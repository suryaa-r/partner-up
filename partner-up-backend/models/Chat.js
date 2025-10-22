const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
  tripId: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', required: true },
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  messages: [{
    sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true, maxlength: 1000 },
    messageType: {
      type: String,
      enum: ['text', 'location', 'meeting_point', 'sos_alert', 'system'],
      default: 'text'
    },
    timestamp: { type: Date, default: Date.now },
    readBy: [{
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      readAt: { type: Date, default: Date.now }
    }],
    locationData: {
      coordinates: [Number],
      address: String,
      accuracy: Number
    }
  }],
  isActive: { type: Boolean, default: true },
  emergencyMode: { type: Boolean, default: false },
  autoDeleteAt: Date,
  deactivatedAt: Date
}, {
  timestamps: true
});

// Index for efficient queries
chatSchema.index({ tripId: 1 });
chatSchema.index({ participants: 1 });
chatSchema.index({ 'messages.timestamp': -1 });

// Auto-deactivate chat after trip completion
chatSchema.methods.deactivateAfterTrip = function() {
  this.isActive = false;
  this.deactivatedAt = new Date();
  // Auto-delete after 7 days for privacy
  this.autoDeleteAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  return this.save();
};

// Enable emergency mode for SOS situations
chatSchema.methods.enableEmergencyMode = function() {
  this.emergencyMode = true;
  return this.save();
};

module.exports = mongoose.model('Chat', chatSchema);