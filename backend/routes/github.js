const express = require('express');
const router = express.Router();
const { syncGitHubData, getStats } = require('../controllers/githubController');
const { protect } = require('../middleware/authMiddleware');

router.post('/sync', protect, syncGitHubData);
router.get('/stats', protect, getStats);

module.exports = router;
