const express = require('express');
const User = require('../models/User');
const Trip = require('../models/Trip');
const auth = require('../middleware/auth');
const { hasService } = require('../config/env-validator');
const router = express.Router();

let emailTransporter = null;
if (hasService('email')) {
  const nodemailer = require('nodemailer');
  emailTransporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
}

// Send SOS alert
router.post('/alert', auth, async (req, res) => {
  try {
    const { location, message, tripId } = req.body;
    const user = await User.findById(req.user.id);
    const trip = await Trip.findByIdAndUpdate(tripId, { isSOSActive: true });
    
    const alert = {
      userId: req.user.id,
      userName: user.name,
      userPhone: user.phone,
      location,
      message,
      tripId,
      timestamp: new Date()
    };
    
    // Notify emergency contacts via SMS/Email
    const notificationResults = [];
    for (const contact of user.emergencyContacts) {
      try {
        if (emailTransporter && contact.email) {
          await emailTransporter.sendMail({
            to: contact.email,
            subject: 'EMERGENCY ALERT - Partner Up',
            text: `${user.name} has triggered an SOS alert. Location: ${location.name}. Message: ${message}`,
            html: `<h2>🚨 EMERGENCY ALERT</h2><p><strong>${user.name}</strong> has triggered an SOS alert.</p><p><strong>Location:</strong> ${location.name}</p><p><strong>Message:</strong> ${message}</p><p><strong>Time:</strong> ${new Date().toLocaleString()}</p>`
          });
          notificationResults.push({ contact: contact.name, status: 'sent', method: 'email' });
        } else {
          // Fallback notification method
          console.log(`SOS Alert for ${contact.name}: ${user.name} needs help at ${location.name}`);
          notificationResults.push({ contact: contact.name, status: 'logged', method: 'console' });
        }
      } catch (error) {
        console.error(`Failed to notify ${contact.name}:`, error.message);
        notificationResults.push({ contact: contact.name, status: 'failed', error: error.message });
      }
    }
    
    alert.notificationResults = notificationResults;
    
    // Emit to all connected sockets
    req.app.get('io').emit('emergency-alert', alert);
    
    res.json({ 
      success: true, 
      alert,
      notificationsStatus: notificationResults.length > 0 ? 'processed' : 'no_contacts'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update live location during trip
router.post('/location', auth, async (req, res) => {
  try {
    const { tripId, coordinates } = req.body;
    const trip = await Trip.findById(tripId);
    
    if (trip.creator.toString() === req.user.id) {
      trip.liveLocation.creator.coordinates = coordinates;
    } else {
      trip.liveLocation.partner.coordinates = coordinates;
    }
    
    await trip.save();
    
    // Emit location update
    req.app.get('io').to(tripId).emit('location-update', {
      userId: req.user.id,
      coordinates
    });
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;