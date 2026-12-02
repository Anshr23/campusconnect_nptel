const express = require('express');
const router = express.Router();
const { getAnalytics } = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, authorize('faculty', 'club_admin', 'admin'), getAnalytics);

module.exports = router;

