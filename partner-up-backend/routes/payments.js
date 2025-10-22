const express = require('express');
const crypto = require('crypto');
const Trip = require('../models/Trip');
const User = require('../models/User');
const auth = require('../middleware/auth');
const { hasService } = require('../config/env-validator');
const router = express.Router();

let razorpay = null;
if (hasService('payments')) {
  const Razorpay = require('razorpay');
  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
}

// Split trip cost
router.post('/split', auth, async (req, res) => {
  try {
    const { tripId, amount } = req.body;
    
    if (!razorpay) {
      return res.json({ 
        orderId: `mock_order_${Date.now()}`, 
        amount: Math.round(amount / 2) * 100,
        mock: true 
      });
    }
    
    const trip = await Trip.findById(tripId);
    const order = await razorpay.orders.create({
      amount: Math.round(amount / 2) * 100,
      currency: 'INR',
      receipt: `trip_${tripId}_${Date.now()}`
    });
    
    res.json({ orderId: order.id, amount: order.amount });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Premium subscription
router.post('/subscribe', auth, async (req, res) => {
  try {
    if (!razorpay) {
      return res.json({ 
        orderId: `mock_sub_${Date.now()}`, 
        amount: 29900,
        mock: true 
      });
    }
    
    const order = await razorpay.orders.create({
      amount: 29900,
      currency: 'INR',
      receipt: `sub_${req.user.id}_${Date.now()}`
    });
    
    res.json({ orderId: order.id, amount: order.amount });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify payment
router.post('/verify', auth, async (req, res) => {
  try {
    const { paymentId, orderId, signature, type } = req.body;
    
    let isValid = false;
    
    if (!razorpay) {
      // Mock mode - allow verification for testing
      isValid = orderId && orderId.startsWith('mock_');
    } else {
      // Real verification
      const body = orderId + '|' + paymentId;
      const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(body.toString())
        .digest('hex');
      isValid = expectedSignature === signature;
    }
    
    if (isValid && type === 'subscription') {
      await User.findByIdAndUpdate(req.user.id, {
        'subscription.type': 'premium',
        'subscription.expiresAt': new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      });
    }
    
    res.json({ success: isValid, verified: isValid });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;