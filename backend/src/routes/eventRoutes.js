const express = require('express');
const router = express.Router();
const {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  approveEvent,
  rejectEvent
} = require('../controllers/eventController');
const { protect, authorize } = require('../middleware/auth');

// Optional auth middleware so getEvents knows who is calling (student vs faculty vs club_admin)
const optionalAuth = async (req, res, next) => {
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    return protect(req, res, next);
  }
  next();
};

router.get('/', optionalAuth, getEvents);
router.get('/:id', getEventById);
router.post('/', protect, authorize('club_admin', 'admin', 'faculty'), createEvent);
router.put('/:id', protect, authorize('club_admin', 'faculty', 'admin'), updateEvent);
router.delete('/:id', protect, authorize('club_admin', 'faculty', 'admin'), deleteEvent);
router.put('/:id/approve', protect, authorize('faculty', 'admin'), approveEvent);
router.put('/:id/reject', protect, authorize('faculty', 'admin'), rejectEvent);

module.exports = router;

