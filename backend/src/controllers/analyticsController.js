const Event = require('../models/Event');
const Registration = require('../models/Registration');
const User = require('../models/User');

// @desc    Get comprehensive participation and system analytics
// @route   GET /api/analytics
// @access  Private (faculty, club_admin, admin)
exports.getAnalytics = async (req, res, next) => {
  try {
    const events = await Event.find({});
    const registrations = await Registration.find({});
    const users = await User.find({});

    const totalEvents = events.length;
    const approvedEvents = events.filter(e => e.status === 'approved').length;
    const pendingEvents = events.filter(e => e.status === 'pending_approval').length;
    const rejectedEvents = events.filter(e => e.status === 'rejected').length;

    const totalRegistrations = registrations.filter(r => r.status !== 'cancelled').length;
    const attendedRegistrations = registrations.filter(r => r.status === 'attended').length;
    const cancelledRegistrations = registrations.filter(r => r.status === 'cancelled').length;

    const totalStudents = users.filter(u => u.role === 'student').length;
    const totalClubs = new Set(events.map(e => e.organizerClub)).size;

    // Total capacity across approved events
    const approvedList = events.filter(e => e.status === 'approved');
    const totalCapacity = approvedList.reduce((acc, ev) => acc + (ev.capacity || 0), 0);
    const totalSeatsFilled = approvedList.reduce((acc, ev) => acc + (ev.registeredCount || 0), 0);
    const overallOccupancyRate = totalCapacity > 0 ? ((totalSeatsFilled / totalCapacity) * 100).toFixed(1) : 0;

    // Category breakdown
    const categoryStats = {};
    events.forEach(ev => {
      const cat = ev.category || 'General';
      if (!categoryStats[cat]) {
        categoryStats[cat] = { count: 0, registrations: 0 };
      }
      categoryStats[cat].count += 1;
      categoryStats[cat].registrations += (ev.registeredCount || 0);
    });

    // Club breakdown
    const clubStats = {};
    events.forEach(ev => {
      const club = ev.organizerClub || 'Independent';
      if (!clubStats[club]) {
        clubStats[club] = { totalEvents: 0, approvedEvents: 0, totalRegistrations: 0, totalCapacity: 0 };
      }
      clubStats[club].totalEvents += 1;
      if (ev.status === 'approved') clubStats[club].approvedEvents += 1;
      clubStats[club].totalRegistrations += (ev.registeredCount || 0);
      clubStats[club].totalCapacity += (ev.capacity || 0);
    });

    // Top popular events
    const topEvents = [...events]
      .filter(e => e.status === 'approved')
      .sort((a, b) => (b.registeredCount || 0) - (a.registeredCount || 0))
      .slice(0, 5)
      .map(e => ({
        id: e._id || e.id,
        title: e.title,
        club: e.organizerClub,
        capacity: e.capacity,
        registered: e.registeredCount || 0,
        fillPercentage: e.capacity > 0 ? Math.round(((e.registeredCount || 0) / e.capacity) * 100) : 0
      }));

    res.json({
      success: true,
      summary: {
        totalEvents,
        approvedEvents,
        pendingEvents,
        rejectedEvents,
        totalRegistrations,
        attendedRegistrations,
        cancelledRegistrations,
        totalStudents,
        totalClubs,
        totalCapacity,
        totalSeatsFilled,
        overallOccupancyRate: `${overallOccupancyRate}%`
      },
      categoryStats,
      clubStats,
      topEvents
    });
  } catch (err) {
    next(err);
  }
};

