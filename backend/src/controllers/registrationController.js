const crypto = require('crypto');
const Registration = require('../models/Registration');
const Event = require('../models/Event');
const User = require('../models/User');
const { sendTransactionalEmail } = require('../utils/emailService');

// Simple QR Code SVG / Data string generator (pure JS, zero extra binary dependency)
function generateTicketQRCode(ticketCode, eventTitle, studentName) {
  const qrData = encodeURIComponent(`CAMPUSCONNECT|TICKET:${ticketCode}|EVENT:${eventTitle}|STUDENT:${studentName}`);
  return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qrData}`;
}

// @desc    Register for an event
// @route   POST /api/registrations/:eventId
// @access  Private (student, admin)
exports.registerForEvent = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    const userId = req.user._id || req.user.id;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    if (event.status !== 'approved') {
      return res.status(400).json({
        success: false,
        message: 'This event is not currently approved for registrations.'
      });
    }

    // Check capacity limit
    const currentCount = event.registeredCount || 0;
    if (currentCount >= event.capacity) {
      return res.status(400).json({
        success: false,
        message: 'Registration closed. This event has reached maximum capacity.'
      });
    }

    // Check if already registered
    const existing = await Registration.findOne({
      event: eventId,
      user: userId,
      status: { $ne: 'cancelled' }
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'You are already registered for this event.',
        registration: existing
      });
    }

    // Generate unique Ticket Code and Seat Number
    const randomSuffix = crypto.randomBytes(3).toString('hex').toUpperCase();
    const ticketCode = `CC-2026-${randomSuffix}`;
    const seatNumber = currentCount + 1;
    const qrCode = generateTicketQRCode(ticketCode, event.title, req.user.name);

    // Create registration
    const registration = await Registration.create({
      event: eventId,
      user: userId,
      ticketCode,
      qrCode,
      seatNumber,
      status: 'confirmed',
      registeredAt: new Date()
    });

    // Increment event registered count
    await Event.findByIdAndUpdate(eventId, {
      $inc: { registeredCount: 1 }
    });

    // Send confirmation email
    await sendTransactionalEmail({
      to: req.user.email,
      subject: `🎟️ Registration Confirmed: ${event.title}`,
      text: `Hello ${req.user.name},\n\nYour registration for "${event.title}" is confirmed!\n\nTicket Code: ${ticketCode}\nSeat No: #${seatNumber}\nDate: ${event.date} at ${event.startTime}\nVenue: ${event.venue}\nOrganizer: ${event.organizerClub}\n\nPlease present your ticket code or QR pass at the venue entrance.`,
      userId: userId,
      eventId: event._id,
      type: 'registration'
    });

    // Format registration object
    const regObj = registration.toObject ? registration.toObject() : { ...registration };

    res.status(201).json({
      success: true,
      message: 'Registration successful! Confirmation pass has been generated.',
      registration: {
        ...regObj,
        event
      }
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get logged in user's registrations
// @route   GET /api/registrations/my
// @access  Private
exports.getMyRegistrations = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const registrations = await Registration.find({ user: userId });

    res.json({
      success: true,
      count: registrations.length,
      registrations
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get attendee list for a specific event (Club Admin / Faculty)
// @route   GET /api/registrations/event/:eventId
// @access  Private (club_admin, faculty, admin)
exports.getEventAttendees = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    const registrations = await Registration.find({ event: eventId });

    res.json({
      success: true,
      event,
      totalRegistered: registrations.length,
      capacity: event.capacity,
      registrations
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Cancel a registration
// @route   PUT /api/registrations/:id/cancel
// @access  Private
exports.cancelRegistration = async (req, res, next) => {
  try {
    const reg = await Registration.findById(req.params.id);
    if (!reg) {
      return res.status(404).json({ success: false, message: 'Registration not found.' });
    }

    const userId = req.user._id || req.user.id;
    if (String(reg.user._id || reg.user) !== String(userId) && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to cancel this registration.' });
    }

    if (reg.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Registration is already cancelled.' });
    }

    const updated = await Registration.findByIdAndUpdate(req.params.id, { status: 'cancelled' });

    // Decrement event registeredCount
    const eventId = reg.event._id || reg.event;
    await Event.findByIdAndUpdate(eventId, {
      $inc: { registeredCount: -1 }
    });

    res.json({
      success: true,
      message: 'Registration cancelled successfully. The seat has been freed.',
      registration: updated
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Check-in attendee by ticket code (Club Admin)
// @route   PUT /api/registrations/check-in/:ticketCode
// @access  Private (club_admin, faculty, admin)
exports.checkInAttendee = async (req, res, next) => {
  try {
    const { ticketCode } = req.params;
    const reg = await Registration.findOne({ ticketCode });

    if (!reg) {
      return res.status(404).json({ success: false, message: 'Ticket code not found.' });
    }

    if (reg.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'This registration has been cancelled.' });
    }

    const updated = await Registration.findByIdAndUpdate(reg._id, { status: 'attended' });

    res.json({
      success: true,
      message: 'Attendee checked in successfully!',
      registration: updated
    });
  } catch (err) {
    next(err);
  }
};
