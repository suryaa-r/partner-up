const express = require('express');
const Trip = require('../models/Trip');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

// Find potential ride partners
router.get('/find/:tripId', auth, async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.tripId).populate('creator');
    if (!trip) return res.status(404).json({ error: 'Trip not found' });
    
    const timeWindow = 2 * 60 * 60 * 1000; // 2 hours
    const maxDistance = 5000; // 5km radius
    
    const matches = await Trip.find({
      _id: { $ne: req.params.tripId },
      creator: { $ne: req.user.id },
      partner: null,
      status: 'open',
      transportMode: trip.transportMode,
      travelTime: {
        $gte: new Date(trip.travelTime.getTime() - timeWindow),
        $lte: new Date(trip.travelTime.getTime() + timeWindow)
      },
      'destination.coordinates': {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: trip.destination.coordinates
          },
          $maxDistance: maxDistance
        }
      }
    }).populate('creator', 'name gender rating');
    
    // Filter by gender preference
    const filteredMatches = matches.filter(match => {
      const userGender = req.user.gender;
      const matchGender = match.creator.gender;
      return (trip.genderPreference === 'any' || trip.genderPreference === matchGender) &&
             (match.genderPreference === 'any' || match.genderPreference === userGender);
    });
    
    res.json(filteredMatches);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Suggest meeting point
router.post('/meeting-point', auth, async (req, res) => {
  try {
    const { tripId, partnerTripId } = req.body;
    const trip1 = await Trip.findById(tripId);
    const trip2 = await Trip.findById(partnerTripId);
    
    // Calculate midpoint between pickup points
    const lat1 = trip1.pickupPoint.coordinates[1];
    const lon1 = trip1.pickupPoint.coordinates[0];
    const lat2 = trip2.pickupPoint.coordinates[1];
    const lon2 = trip2.pickupPoint.coordinates[0];
    
    const midLat = (lat1 + lat2) / 2;
    const midLon = (lon1 + lon2) / 2;
    
    const meetingPoint = {
      name: 'Suggested Meeting Point',
      coordinates: [midLon, midLat]
    };
    
    res.json({ meetingPoint });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Send match request
router.post('/request', auth, async (req, res) => {
  try {
    const { tripId, targetTripId, meetingPoint } = req.body;
    const user = await User.findById(req.user.id);
    
    // Check subscription limits
    if (user.subscription.type === 'free' && user.subscription.matchesUsed >= 3) {
      return res.status(403).json({ error: 'Free match limit exceeded' });
    }
    
    const targetTrip = await Trip.findByIdAndUpdate(
      targetTripId, 
      { 
        partner: req.user.id,
        status: 'matched',
        meetingPoint
      }, 
      { new: true }
    );
    
    // Update user's match count
    if (user.subscription.type === 'free') {
      user.subscription.matchesUsed += 1;
      await user.save();
    }
    
    res.json({ message: 'Match request sent', trip: targetTrip });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Accept/Reject match
router.post('/respond', auth, async (req, res) => {
  try {
    const { tripId, action } = req.body; // action: 'accept' or 'reject'
    const status = action === 'accept' ? 'confirmed' : 'open';
    const partner = action === 'accept' ? undefined : null;
    
    const trip = await Trip.findByIdAndUpdate(
      tripId,
      { status, ...(action === 'reject' && { partner }) },
      { new: true }
    );
    
    res.json({ message: `Match ${action}ed`, trip });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;