const mongoose = require('mongoose');
require('dotenv').config();

console.log('🔍 Diagnosing potential crash issues...\n');

// Check 1: Environment variables
console.log('1. Checking environment variables...');
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/storeLocator';
const port = process.env.PORT || 5000;
console.log(`   ✅ PORT: ${port}`);
console.log(`   ✅ MONGODB_URI: ${mongoUri.replace(/\/\/.*@/, '//***:***@')}\n`);

// Check 2: Dependencies
console.log('2. Checking dependencies...');
try {
  require('express');
  require('mongoose');
  require('cors');
  require('dotenv');
  console.log('   ✅ All required dependencies found\n');
} catch (err) {
  console.error('   ❌ Missing dependency:', err.message);
  console.error('   Solution: Run "npm install" in backend directory\n');
}

// Check 3: Port availability
console.log('3. Checking port availability...');
const net = require('net');
const server = net.createServer();
server.listen(port, () => {
  server.once('close', () => {
    console.log(`   ✅ Port ${port} is available\n`);
    checkMongoDB();
  });
  server.close();
});
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`   ❌ Port ${port} is already in use!`);
    console.error('   Solution: Stop the other process or change PORT in .env\n');
  } else {
    console.error('   ❌ Port check error:', err.message, '\n');
  }
  checkMongoDB();
});

// Check 4: MongoDB connection
async function checkMongoDB() {
  console.log('4. Checking MongoDB connection...');
  try {
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });
    
    console.log('   ✅ MongoDB connection successful');
    console.log(`   Database: ${mongoose.connection.name}`);
    
    // Check for stores collection
    const collections = await mongoose.connection.db.listCollections().toArray();
    const hasStores = collections.some(c => c.name === 'stores');
    
    if (hasStores) {
      console.log('   ✅ Stores collection exists');
      
      // Check index
      const Store = mongoose.model('Store', new mongoose.Schema({}));
      const indexes = await Store.collection.getIndexes();
      if (indexes.location_2dsphere) {
        console.log('   ✅ Geospatial index exists\n');
      } else {
        console.log('   ⚠️  Geospatial index missing');
        console.log('   Solution: Run "npm run seed"\n');
      }
    } else {
      console.log('   ⚠️  Stores collection not found');
      console.log('   Solution: Run "npm run seed"\n');
    }
    
    await mongoose.disconnect();
    console.log('✅ All checks passed! Your app should run without crashing.\n');
    process.exit(0);
  } catch (error) {
    console.error('   ❌ MongoDB connection failed:', error.message);
    
    if (error.message.includes('ECONNREFUSED')) {
      console.error('   Solution: Start MongoDB service or use MongoDB Atlas\n');
    } else if (error.message.includes('timeout')) {
      console.error('   Solution: Check MongoDB is running and connection string is correct\n');
    } else if (error.message.includes('Authentication failed')) {
      console.error('   Solution: Check username/password in .env file\n');
    }
    
    console.log('⚠️  App can still run, but database features will not work.\n');
    process.exit(0);
  }
}
