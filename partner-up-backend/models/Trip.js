const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  partner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  
  // Trip Details
  pickupPoint: {
    name: { type: String, required: true },
    coordinates: { type: [Number], required: true },
    address: String
  },
  destination: {
    name: { type: String, required: true },
    coordinates: { type: [Number], required: true },
    address: String
  },
  meetingPoint: {
    name: String,
    coordinates: [Number],
    address: String,
    suggestedBy: { type: String, enum: ['system', 'creator', 'partner'], default: 'system' }
  },
  
  // Timing & Duration
  travelTime: { type: Date, required: true },
  estimatedDuration: Number, // in minutes
  actualStartTime: Date,
  actualEndTime: Date,
  
  // Trip Status
  status: {
    type: String,
    enum: ['open', 'matched', 'confirmed', 'in-progress', 'completed', 'cancelled', 'expired'],
    default: 'open'
  },
  
  // Transportation
  transportMode: {
    type: String,
    enum: ['car', 'bike', 'bus', 'train', 'metro', 'auto', 'taxi', 'shared_cab'],
    required: true
  },
  vehicleDetails: {
    number: String,
    model: String,
    color: String
  },
  
  // Cost Details
  estimatedCost: { type: Number, required: true },
  actualCost: Number,
  splitCost: Number,
  currency: { type: String, default: 'INR' },
  paymentStatus: {
    type: String,
    enum: ['pending', 'creator_paid', 'partner_paid', 'both_paid', 'disputed'],
    default: 'pending'
  },
  
  // Matching & Preferences
  genderPreference: { type: String, enum: ['any', 'male', 'female'], default: 'any' },
  autoMatch: { type: Boolean, default: false },
  maxWaitTime: { type: Number, default: 15 }, // minutes
  notes: { type: String, maxlength: 200 },
  
  // Safety & Tracking
  isSOSActive: { type: Boolean, default: false },
  sosTriggeredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  sosTimestamp: Date,
  liveLocation: {
    creator: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [0, 0] },
      lastUpdated: { type: Date, default: Date.now }
    },
    partner: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [0, 0] },
      lastUpdated: { type: Date, default: Date.now }
    }
  },
  
  // Communication
  chatEnabled: { type: Boolean, default: true },
  lastMessageAt: Date,
  
  // Ratings & Reviews (after trip completion)
  ratings: {
    creatorRating: { type: Number, min: 1, max: 5 },
    partnerRating: { type: Number, min: 1, max: 5 },
    creatorReview: { type: String, maxlength: 500 },
    partnerReview: { type: String, maxlength: 500 },
    safetyRating: {
      creator: { type: Number, min: 1, max: 5 },
      partner: { type: Number, min: 1, max: 5 }
    }
  },
  
  // Trip Analytics
  distance: Number, // in kilometers
  carbonSaved: Number, // estimated CO2 saved
  moneySaved: Number // amount saved by sharing
}, {
  timestamps: true
});

// Calculate split cost
tripSchema.pre('save', function(next) {
  if (this.actualCost) {
    this.splitCost = this.actualCost / 2;
  } else if (this.estimatedCost) {
    this.splitCost = this.estimatedCost / 2;
  }
  next();
});

// Index for geospatial queries
tripSchema.index({ 'pickupPoint.coordinates': '2dsphere' });
tripSchema.index({ 'destination.coordinates': '2dsphere' });
tripSchema.index({ travelTime: 1 });
tripSchema.index({ status: 1 });

module.exports = mongoose.model('Trip', tripSchema);