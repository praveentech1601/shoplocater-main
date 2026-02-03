const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/storeLocator';
  
  console.log('Testing MongoDB connection...');
  console.log('Connection string:', uri.replace(/\/\/.*@/, '//***:***@')); // Hide password
  
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
    });
    
    console.log('✅ MongoDB Connected Successfully!');
    console.log('Database:', mongoose.connection.name);
    console.log('Host:', mongoose.connection.host);
    console.log('Port:', mongoose.connection.port);
    
    // Test a simple query
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name));
    
    await mongoose.disconnect();
    console.log('✅ Connection test passed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection Failed!');
    console.error('Error:', error.message);
    
    if (error.message.includes('ECONNREFUSED')) {
      console.error('\n💡 Solution: MongoDB is not running.');
      console.error('   - Start MongoDB service (services.msc)');
      console.error('   - Or use MongoDB Atlas (cloud)');
    } else if (error.message.includes('timeout')) {
      console.error('\n💡 Solution: MongoDB is not reachable.');
      console.error('   - Check if MongoDB is running');
      console.error('   - Verify connection string is correct');
      console.error('   - Check firewall settings');
    } else if (error.message.includes('Authentication failed')) {
      console.error('\n💡 Solution: Wrong username/password.');
      console.error('   - Check your .env file');
      console.error('   - Verify MongoDB Atlas credentials');
    } else if (error.message.includes('IP')) {
      console.error('\n💡 Solution: IP address not whitelisted (MongoDB Atlas).');
      console.error('   - Go to Atlas → Network Access');
      console.error('   - Add your IP or 0.0.0.0/0 (for development)');
    }
    
    process.exit(1);
  }
}

testConnection();
