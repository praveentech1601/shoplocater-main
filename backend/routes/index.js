const express = require('express');
const router = express.Router();
const storeRoutes = require('./storeRoutes');
const { healthCheck } = require('../controllers/storeController');

// Store routes
router.use('/stores', storeRoutes);

// Health check route
router.get('/health', healthCheck);

module.exports = router;
