const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/partner-up')
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection failed:', err));

// User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phoneVerified: { type: Boolean, default: false },
  kycStatus: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

async function createTestData() {
  try {
    // Clear existing users
    await User.deleteMany({});
    console.log('🗑️ Cleared existing users');

    // Create test user
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    const testUser = new User({
      name: 'Test User',
      email: 'test@example.com',
      phone: '+1234567890',
      password: hashedPassword,
      phoneVerified: true,
      kycStatus: 'verified'
    });

    await testUser.save();
    console.log('✅ Test user created:');
    console.log('   Email: test@example.com');
    console.log('   Phone: +1234567890');
    console.log('   Password: password123');

    // Create another test user
    const testUser2 = new User({
      name: 'Alice Johnson',
      email: 'alice@example.com',
      phone: '+1234567891',
      password: hashedPassword,
      phoneVerified: true,
      kycStatus: 'verified'
    });

    await testUser2.save();
    console.log('✅ Second test user created:');
    console.log('   Email: alice@example.com');
    console.log('   Phone: +1234567891');
    console.log('   Password: password123');

    console.log('🎉 Test data created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating test data:', error);
    process.exit(1);
  }
}

createTestData();