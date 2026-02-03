const express = require('express');
const router = express.Router();
const {
  getStoresWithinRadius,
  getAllStores,
  healthCheck
} = require('../controllers/storeController');

// Get stores within radius
router.get('/', getStoresWithinRadius);

// Get all stores
router.get('/all', getAllStores);

module.exports = router;
