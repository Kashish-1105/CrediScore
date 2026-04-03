const express = require('express');
const router = express.Router();
const { getTrends } = require('../controllers/trendController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getTrends);

module.exports = router;
