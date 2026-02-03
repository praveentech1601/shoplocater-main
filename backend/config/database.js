const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/storeLocator';

const connectDB = async () => {
  console.log('Attempting to connect to MongoDB...');
  console.log('Connection string:', MONGODB_URI.replace(/\/\/.*@/, '//***:***@')); // Hide password

  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000, // 10 second timeout
    });

    console.log('✅ MongoDB Connected Successfully!');
    console.log('Database:', mongoose.connection.name);

    // Verify geospatial index exists
    try {
      const Store = require('../models/Store');
      const indexes = await Store.collection.getIndexes();
      if (!indexes.location_2dsphere) {
        console.warn('⚠️  WARNING: Geospatial index not found.');
        console.warn('   Run "npm run seed" in the backend directory to create it.');
      } else {
        console.log('✅ Geospatial index verified');
      }
    } catch (err) {
      console.warn('Could not verify index:', err.message);
    }

    return mongoose.connection;
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    console.error('\n💡 Troubleshooting:');

    if (err.message.includes('ECONNREFUSED') || err.message.includes('timeout')) {
      console.error('   1. Make sure MongoDB is running');
      console.error('   2. For local MongoDB: Start the service (services.msc)');
      console.error('   3. Or use MongoDB Atlas (cloud) - see MONGODB_CONNECTION_GUIDE.md');
      console.error('   4. Test connection: npm run test-connection');
    } else if (err.message.includes('Authentication failed')) {
      console.error('   1. Check your username/password in .env file');
      console.error('   2. Verify MongoDB Atlas credentials');
    } else if (err.message.includes('IP')) {
      console.error('   1. Go to MongoDB Atlas → Network Access');
      console.error('   2. Add your IP address or 0.0.0.0/0 (for development)');
    }

    console.error('\n📖 See MONGODB_CONNECTION_GUIDE.md for detailed instructions');
    throw err;
  }
};

module.exports = connectDB;
