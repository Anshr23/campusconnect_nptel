const express = require('express');
const router = express.Router();
const { getUserNotifications, markAsRead, getEmailOutbox } = require('../controllers/notificationController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, getUserNotifications);
router.put('/:id/read', protect, markAsRead);
router.get('/emails/outbox', protect, authorize('faculty', 'admin'), getEmailOutbox);

module.exports = router;

