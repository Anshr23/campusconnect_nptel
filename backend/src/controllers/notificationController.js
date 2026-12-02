const Notification = require('../models/Notification');
const { getRecentEmails } = require('../utils/emailService');

// @desc    Get notifications for logged-in user
// @route   GET /api/notifications
// @access  Private
exports.getUserNotifications = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const notifications = await Notification.find({ recipient: userId });

    res.json({
      success: true,
      count: notifications.length,
      unreadCount: notifications.filter(n => !n.read).length,
      notifications
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Mark notification as read
// @route   PUT /api/notifications/:id/read
// @access  Private
exports.markAsRead = async (req, res, next) => {
  try {
    const updated = await Notification.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );

    res.json({
      success: true,
      notification: updated
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get sent transactional email logs (for demonstration and audit)
// @route   GET /api/notifications/emails/outbox
// @access  Private (faculty, admin)
exports.getEmailOutbox = (req, res) => {
  res.json({
    success: true,
    emails: getRecentEmails()
  });
};

