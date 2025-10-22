const express = require('express');
const Chat = require('../models/Chat');
const Trip = require('../models/Trip');
const auth = require('../middleware/auth');
const router = express.Router();

// Get all chats for user
router.get('/', auth, async (req, res) => {
  try {
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState !== 1) {
      // Mock chats data
      const mockChats = [
        {
          _id: '1',
          tripId: '1',
          participants: [req.user.id],
          messages: [{
            sender: { name: 'Travel Partner' },
            content: 'Looking forward to our trip!',
            timestamp: new Date()
          }],
          trip: {
            pickupPoint: { name: 'Koramangala' },
            destination: { name: 'Electronic City' },
            partner: { name: 'Sarah K.' }
          }
        }
      ];
      return res.json({ success: true, data: mockChats });
    }
    
    const chats = await Chat.find({
      participants: req.user.id,
      isActive: true
    })
    .populate('tripId', 'pickupPoint destination partner creator')
    .populate('messages.sender', 'name')
    .sort({ updatedAt: -1 });
    
    res.json({ success: true, data: chats });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get chat for trip
router.get('/:tripId', auth, async (req, res) => {
  try {
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState !== 1) {
      // Mock chat data
      const mockChat = {
        _id: req.params.tripId,
        tripId: req.params.tripId,
        participants: [req.user.id],
        messages: [
          {
            _id: '1',
            sender: { _id: req.user.id, name: 'You' },
            content: 'Hi! Looking forward to traveling together.',
            timestamp: new Date(Date.now() - 10 * 60 * 1000)
          }
        ],
        isActive: true
      };
      return res.json(mockChat);
    }
    
    const chat = await Chat.findOne({ 
      tripId: req.params.tripId,
      participants: req.user.id 
    }).populate('messages.sender', 'name');
    
    if (!chat) {
      return res.status(404).json({ error: 'Chat not found' });
    }
    
    res.json(chat);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Send message
router.post('/:tripId/message', auth, async (req, res) => {
  try {
    const { content } = req.body;
    const mongoose = require('mongoose');
    
    if (mongoose.connection.readyState !== 1) {
      // Mock message sending
      const mockMessage = {
        _id: Date.now().toString(),
        sender: req.user.id,
        content,
        timestamp: new Date()
      };
      
      // Emit real-time message if socket available
      const io = req.app.get('io');
      if (io) {
        io.to(req.params.tripId).emit('new-message', mockMessage);
      }
      
      return res.json({ success: true, message: 'Message sent (mock mode)', data: mockMessage });
    }
    
    let chat = await Chat.findOne({ tripId: req.params.tripId });
    
    if (!chat) {
      const trip = await Trip.findById(req.params.tripId);
      chat = new Chat({
        tripId: req.params.tripId,
        participants: [trip.creator, trip.partner]
      });
    }
    
    chat.messages.push({
      sender: req.user.id,
      content
    });
    
    await chat.save();
    
    // Emit real-time message
    const io = req.app.get('io');
    if (io) {
      io.to(req.params.tripId).emit('new-message', {
        sender: req.user.id,
        content,
        timestamp: new Date()
      });
    }
    
    res.json({ success: true, message: 'Message sent' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;