const express = require('express');
const router = express.Router();
const { getRoadmap } = require('../controllers/featuresController');
const { protect } = require('../middleware/authMiddleware');

router.get('/roadmap', protect, getRoadmap);

module.exports = router;
