const express = require('express');
const router = express.Router();
const { getTimeline } = require('../controllers/timelineController');
const { protect } = require('../middleware/authMiddleware');

router.get('/:bookingId', protect, getTimeline);

module.exports = router;