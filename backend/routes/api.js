const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');

// Define API routes
router.get('/test', apiController.testRoute);

module.exports = router;
