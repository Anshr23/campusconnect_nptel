const Event = require('../models/Event');
const User = require('../models/User');
const { sendTransactionalEmail } = require('../utils/emailService');

// @desc    Get all events (filtered by query params)
// @route   GET /api/events
// @access  Public (returns approved events by default)
exports.getEvents = async (req, res, next) => {
  try {
    const { category, search, status, club, myClub } = req.query;
    let filter = {};

    // If unauthenticated or student, show only approved events unless explicitly requested by authorized user
    if (status) {
      filter.status = status;
    } else if (!req.user || req.user.role === 'student') {
      filter.status = 'approved';
    }

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (club) {
      filter.organizerClub = club;
    }

    if (myClub && req.user && req.user.clubName) {
      filter.organizerClub = req.user.clubName;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { organizerClub: { $regex: search, $options: 'i' } },
        { venue: { $regex: search, $options: 'i' } }
      ];
    }

    const events = await Event.find(filter);

    // Enforce calculation of remaining capacity
    const enrichedEvents = events.map(ev => {
      const evObj = ev.toObject ? ev.toObject() : { ...ev };
      return {
        ...evObj,
        availableSeats: Math.max(0, evObj.capacity - (evObj.registeredCount || 0)),
        isSoldOut: (evObj.registeredCount || 0) >= evObj.capacity
      };
    });

    res.json({
      success: true,
      count: enrichedEvents.length,
      events: enrichedEvents
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single event by ID
// @route   GET /api/events/:id
// @access  Public
exports.getEventById = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    const evObj = event.toObject ? event.toObject() : { ...event };
    const enriched = {
      ...evObj,
      availableSeats: Math.max(0, evObj.capacity - (evObj.registeredCount || 0)),
      isSoldOut: (evObj.registeredCount || 0) >= evObj.capacity
    };

    res.json({
      success: true,
      event: enriched
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create a new event proposal (Club Admin)
// @route   POST /api/events
// @access  Private (club_admin, admin)
exports.createEvent = async (req, res, next) => {
  try {
    const {
      title,
      description,
      category,
      organizerClub,
      date,
      startTime,
      endTime,
      venue,
      capacity,
      registrationDeadline,
      bannerUrl,
      tags
    } = req.body;

    if (!title || !description || !date || !venue || !capacity) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, description, date, venue, and capacity.'
      });
    }

    const defaultBanner = bannerUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=60';

    const event = await Event.create({
      title,
      description,
      category: category || 'Technical',
      organizerClub: organizerClub || req.user.clubName || 'Campus Club',
      clubAdmin: req.user._id,
      date,
      startTime: startTime || '10:00 AM',
      endTime: endTime || '04:00 PM',
      venue,
      capacity: Number(capacity),
      registeredCount: 0,
      registrationDeadline: registrationDeadline || date,
      bannerUrl: defaultBanner,
      status: 'pending_approval',
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : ['Campus', 'College'])
    });

    // Notify faculty coordinators
    const faculties = await User.find({ role: 'faculty' });
    for (const faculty of faculties) {
      await sendTransactionalEmail({
        to: faculty.email,
        subject: `[CampusConnect] New Event Approval Request: ${event.title}`,
        text: `Club ${event.organizerClub} has submitted "${event.title}" for approval scheduled on ${event.date} at ${event.venue}. Capacity: ${event.capacity}.`,
        userId: faculty._id || faculty.id,
        eventId: event._id,
        type: 'approval'
      });
    }

    res.status(201).json({
      success: true,
      message: 'Event proposal created and submitted for faculty approval.',
      event
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Approve an event (Faculty Coordinator)
// @route   PUT /api/events/:id/approve
// @access  Private (faculty, admin)
exports.approveEvent = async (req, res, next) => {
  try {
    const { approvalNotes } = req.body;
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      {
        status: 'approved',
        approvalNotes: approvalNotes || 'Approved by Faculty Coordinator.',
        approvedBy: req.user._id,
        approvedAt: new Date()
      },
      { new: true }
    );

    // Notify the club organizer
    if (event.clubAdmin) {
      const clubAdminUser = await User.findById(event.clubAdmin);
      if (clubAdminUser) {
        await sendTransactionalEmail({
          to: clubAdminUser.email,
          subject: `✅ Event Approved: ${event.title}`,
          text: `Congratulations! Your event "${event.title}" has been approved by ${req.user.name}. It is now live for student registrations.`,
          userId: clubAdminUser._id || clubAdminUser.id,
          eventId: event._id,
          type: 'approval'
        });
      }
    }

    res.json({
      success: true,
      message: 'Event has been approved and published.',
      event: updatedEvent
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Reject an event (Faculty Coordinator)
// @route   PUT /api/events/:id/reject
// @access  Private (faculty, admin)
exports.rejectEvent = async (req, res, next) => {
  try {
    const { approvalNotes } = req.body;
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      {
        status: 'rejected',
        approvalNotes: approvalNotes || 'Event does not meet university guidelines or scheduling conflict exists.',
        approvedBy: req.user._id,
        approvedAt: new Date()
      },
      { new: true }
    );

    // Notify club organizer
    if (event.clubAdmin) {
      const clubAdminUser = await User.findById(event.clubAdmin);
      if (clubAdminUser) {
        await sendTransactionalEmail({
          to: clubAdminUser.email,
          subject: `❌ Event Review Update: ${event.title}`,
          text: `Your event proposal "${event.title}" was rejected. Review remarks: ${approvalNotes || 'Scheduling conflict or guideline issue.'}`,
          userId: clubAdminUser._id || clubAdminUser.id,
          eventId: event._id,
          type: 'rejection'
        });
      }
    }

    res.json({
      success: true,
      message: 'Event has been rejected.',
      event: updatedEvent
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Private (club_admin, faculty, admin)
exports.updateEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    // Check ownership if club_admin
    if (req.user.role === 'club_admin' && String(event.clubAdmin) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: 'You can only edit events created by your club.' });
    }

    const updatedEvent = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });

    res.json({
      success: true,
      message: 'Event updated successfully.',
      event: updatedEvent
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Private (club_admin, faculty, admin)
exports.deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    if (req.user.role === 'club_admin' && String(event.clubAdmin) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: 'You can only delete events created by your club.' });
    }

    await Event.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Event deleted successfully.'
    });
  } catch (err) {
    next(err);
  }
};
