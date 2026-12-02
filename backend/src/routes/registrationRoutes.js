const express = require('express');
const router = express.Router();
const {
  registerForEvent,
  getMyRegistrations,
  getEventAttendees,
  cancelRegistration,
  checkInAttendee
} = require('../controllers/registrationController');
const { protect, authorize } = require('../middleware/auth');

router.post('/:eventId', protect, registerForEvent);
router.get('/my', protect, getMyRegistrations);
router.get('/event/:eventId', protect, authorize('club_admin', 'faculty', 'admin'), getEventAttendees);
router.put('/:id/cancel', protect, cancelRegistration);
router.put('/check-in/:ticketCode', protect, authorize('club_admin', 'faculty', 'admin'), checkInAttendee);

module.exports = router;

