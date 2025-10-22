const mongoose = require('mongoose');

async function testLocalConnection() {
  try {
    console.log('🔄 Testing local MongoDB connection...');
    
    // Test local MongoDB
    await mongoose.connect('mongodb://localhost:27017/partnerup-test');
    
    console.log('✅ Local MongoDB connected!');
    console.log('Database:', mongoose.connection.name);
    
  } catch (error) {
    console.error('❌ Local MongoDB not running:', error.message);
    console.log('💡 Install MongoDB locally or use MongoDB Atlas');
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

testLocalConnection();