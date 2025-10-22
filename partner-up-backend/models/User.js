const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true, unique: true },
  password: { type: String, required: true, minlength: 6 },
  profilePicture: { type: String, default: '' },
  
  // KYC Information - Enhanced for travel safety
  kycStatus: { 
    type: String, 
    enum: ['pending', 'verified', 'rejected'], 
    default: 'pending' 
  },
  kycDocuments: {
    idType: { type: String, enum: ['aadhar', 'passport', 'license', 'voter_id'] },
    idNumber: String,
    documentUrl: String,
    verifiedAt: Date,
    verifiedBy: String
  },
  
  // Profile Details
  age: { type: Number, min: 18 },
  gender: { type: String, enum: ['male', 'female', 'other'] },
  bio: { type: String, maxlength: 500 },
  
  // Safety & Trust System
  rating: { type: Number, default: 0, min: 0, max: 5 },
  totalRatings: { type: Number, default: 0 },
  trustScore: { type: Number, default: 0, min: 0, max: 100 },
  emergencyContacts: [{
    name: { type: String, required: true },
    phone: { type: String, required: true },
    relation: { type: String, required: true }
  }],
  
  // Travel Preferences
  genderPreference: { type: String, enum: ['any', 'male', 'female'], default: 'any' },
  preferredTransport: [{ type: String, enum: ['car', 'bike', 'bus', 'train', 'metro', 'auto', 'taxi'] }],
  smokingPreference: { type: String, enum: ['no_smoking', 'smoking_ok', 'no_preference'], default: 'no_preference' },
  musicPreference: { type: String, enum: ['quiet', 'music_ok', 'no_preference'], default: 'no_preference' },
  
  // Subscription & Usage
  subscription: {
    type: { type: String, enum: ['free', 'premium'], default: 'free' },
    expiresAt: Date,
    tripsUsed: { type: Number, default: 0 },
    maxTrips: { type: Number, default: 3 } // Free users get 3 trips
  },
  
  // App Settings
  isActive: { type: Boolean, default: true },
  lastSeen: { type: Date, default: Date.now },
  deviceTokens: [String],
  notificationSettings: {
    tripMatches: { type: Boolean, default: true },
    messages: { type: Boolean, default: true },
    safety: { type: Boolean, default: true }
  },
  
  // Location & Travel History
  currentLocation: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] },
    address: String,
    updatedAt: { type: Date, default: Date.now }
  },
  frequentRoutes: [{
    from: String,
    to: String,
    count: { type: Number, default: 1 }
  }]
}, {
  timestamps: true
});

// Index for geospatial queries
userSchema.index({ currentLocation: '2dsphere' });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Update rating method
userSchema.methods.updateRating = function(newRating) {
  this.rating = ((this.rating * this.totalRatings) + newRating) / (this.totalRatings + 1);
  this.totalRatings += 1;
};

module.exports = mongoose.model('User', userSchema);