const express = require('express');
const Trip = require('../models/Trip');
const auth = require('../middleware/auth');
const router = express.Router();

// Create trip
router.post('/', auth, async (req, res) => {
  console.log('POST /api/trips route hit');
  console.log('Request headers:', req.headers);
  console.log('Request body:', req.body);
  console.log('User from auth:', req.user);
  
  try {
    const TripController = require('../controllers/TripController');
    await TripController.createTrip(req, res);
  } catch (error) {
    console.error('Trip route error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get user's trips
router.get('/', auth, async (req, res) => {
  try {
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState !== 1) {
      // Mock data when DB unavailable
      const mockTrips = [
        {
          _id: '1',
          creator: { _id: req.user.id, name: 'You', email: req.user.email },
          pickupPoint: { name: 'Koramangala', coordinates: [77.6271, 12.9279] },
          destination: { name: 'Electronic City', coordinates: [77.6603, 12.8456] },
          travelTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
          status: 'open',
          transportMode: 'car',
          estimatedCost: 300
        }
      ];
      return res.json(mockTrips);
    }
    
    const trips = await Trip.find({ 
      $or: [{ creator: req.user.id }, { partner: req.user.id }] 
    }).populate('creator partner', 'name email');
    res.json(trips);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get trip by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const TripController = require('../controllers/TripController');
    await TripController.getTrip(req, res);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get active trips with pagination
router.get('/active', auth, async (req, res) => {
  try {
    const TripController = require('../controllers/TripController');
    await TripController.getActiveTrips(req, res, (error) => {
      res.status(500).json({ error: error.message });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Find available trips with pagination
router.get('/available', auth, async (req, res) => {
  try {
    const TripController = require('../controllers/TripController');
    await TripController.getActiveTrips(req, res, (error) => {
      res.status(500).json({ error: error.message });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Search trips
router.get('/search', auth, async (req, res) => {
  try {
    const TripController = require('../controllers/TripController');
    await TripController.searchTrips(req, res, (error) => {
      res.status(500).json({ error: error.message });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Join a trip
router.post('/:id/join', auth, async (req, res) => {
  try {
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState !== 1) {
      return res.json({ 
        success: true, 
        message: 'Successfully joined trip (mock mode)' 
      });
    }
    
    const trip = await Trip.findByIdAndUpdate(
      req.params.id,
      { 
        partner: req.user.id,
        status: 'matched'
      },
      { new: true }
    ).populate('creator partner', 'name email');
    
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }
    
    res.json({ success: true, trip, message: 'Successfully joined trip' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;