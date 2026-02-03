const Store = require('../models/Store');
const mongoose = require('mongoose');
const {
  generateDynamicStores,
  getLocationName
} = require('../utils/storeUtils');

// Get stores within radius
const getStoresWithinRadius = async (req, res) => {
  try {
    const { latitude, longitude, radius = 5000 } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({ error: 'Latitude and longitude are required' });
    }

    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);
    const radiusInMeters = parseFloat(radius);

    // Validate coordinates
    if (isNaN(lat) || isNaN(lng) || isNaN(radiusInMeters)) {
      return res.status(400).json({ error: 'Invalid latitude, longitude, or radius values' });
    }

    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      return res.status(400).json({ error: 'Invalid coordinate range' });
    }

    // Check if MongoDB is connected
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'Database not connected' });
    }

    // First, try to find stores in database
    let stores = [];
    try {
      stores = await Store.aggregate([
        {
          $geoNear: {
            near: {
              type: 'Point',
              coordinates: [lng, lat]
            },
            distanceField: 'distance',
            maxDistance: radiusInMeters,
            spherical: true
          }
        },
        {
          $limit: 50
        }
      ]);
    } catch (err) {
      // If geospatial query fails (e.g., no index), continue to generate stores
      console.warn('Database query failed, generating dynamic stores:', err.message);
    }

    // If no stores found or very few, generate dynamic stores near the location
    if (stores.length < 5) {
      const locationName = getLocationName(lat, lng);
      const dynamicStores = generateDynamicStores(lat, lng, radiusInMeters, stores.length, locationName);
      stores = [...stores, ...dynamicStores];
      
      // Sort by distance (closest first)
      stores.sort((a, b) => (a.distance || 0) - (b.distance || 0));
      
      // Limit to 50 stores
      stores = stores.slice(0, 50);
    }

    res.json(stores);
  } catch (error) {
    console.error('Error fetching stores:', error);
    
    // Provide more specific error messages
    let errorMessage = 'Server error';
    if (error.message && error.message.includes('index')) {
      errorMessage = 'Geospatial index not found. Please run the seed script to create the index.';
    } else if (error.message) {
      errorMessage = error.message;
    }
    
    res.status(500).json({ 
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

// Get all stores
const getAllStores = async (req, res) => {
  try {
    const stores = await Store.find();
    res.json(stores);
  } catch (error) {
    console.error('Error fetching all stores:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Health check
const healthCheck = (req, res) => {
  res.json({ 
    status: 'OK',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
};

module.exports = {
  getStoresWithinRadius,
  getAllStores,
  healthCheck
};
