const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// In-memory OTP storage (use Redis in production)
const otpStore = new Map();

// Send OTP for KYC verification
router.post('/send', auth, async (req, res) => {
  try {
    const { purpose, idType, idNumber } = req.body;
    const userId = req.user.id;
    
    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Store OTP with expiry (5 minutes)
    const otpData = {
      otp: otp,
      userId: userId,
      purpose: purpose,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
      attempts: 0
    };
    
    otpStore.set(userId, otpData);
    
    // In production, integrate with SMS service (Twilio, AWS SNS, etc.)
    // For demo, log OTP to console
    console.log(`\n🔐 OTP for user ${userId} (${req.user.phone}): ${otp}`);
    console.log(`Purpose: ${purpose}`);
    console.log(`Expires at: ${otpData.expiresAt}\n`);
    
    // Simulate SMS sending delay
    setTimeout(() => {
      res.json({ 
        success: true, 
        message: 'OTP sent to your registered mobile number',
        expiresIn: 300 // 5 minutes in seconds
      });
    }, 1000);
    
  } catch (error) {
    console.error('OTP send error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to send OTP. Please try again.' 
    });
  }
});

// Verify OTP
router.post('/verify', auth, async (req, res) => {
  try {
    const { otp, purpose } = req.body;
    const userId = req.user.id;
    
    const storedOtpData = otpStore.get(userId);
    
    if (!storedOtpData) {
      return res.status(400).json({ 
        success: false,
        error: 'No OTP found. Please request a new OTP.' 
      });
    }
    
    // Check if OTP expired
    if (new Date() > storedOtpData.expiresAt) {
      otpStore.delete(userId);
      return res.status(400).json({ 
        success: false,
        error: 'OTP expired. Please request a new OTP.' 
      });
    }
    
    // Check attempt limit
    if (storedOtpData.attempts >= 3) {
      otpStore.delete(userId);
      return res.status(400).json({ 
        success: false,
        error: 'Too many failed attempts. Please request a new OTP.' 
      });
    }
    
    // Verify OTP
    if (storedOtpData.otp === otp && storedOtpData.purpose === purpose) {
      // OTP verified successfully
      otpStore.delete(userId);
      
      console.log(`✅ OTP verified successfully for user ${userId}`);
      
      res.json({ 
        success: true, 
        message: 'OTP verified successfully'
      });
    } else {
      // Increment attempt count
      storedOtpData.attempts++;
      otpStore.set(userId, storedOtpData);
      
      res.status(400).json({ 
        success: false,
        error: `Invalid OTP. ${3 - storedOtpData.attempts} attempts remaining.`
      });
    }
  } catch (error) {
    console.error('OTP verify error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to verify OTP. Please try again.' 
    });
  }
});

// Resend OTP
router.post('/resend', auth, async (req, res) => {
  try {
    const { purpose } = req.body;
    const userId = req.user.id;
    
    // Check if user can request new OTP (rate limiting)
    const existingOtp = otpStore.get(userId);
    if (existingOtp) {
      const timeSinceLastOtp = new Date() - existingOtp.createdAt;
      if (timeSinceLastOtp < 60000) { // 1 minute cooldown
        return res.status(400).json({
          success: false,
          error: 'Please wait before requesting a new OTP.'
        });
      }
    }
    
    // Generate new OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    const otpData = {
      otp: otp,
      userId: userId,
      purpose: purpose,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
      attempts: 0
    };
    
    otpStore.set(userId, otpData);
    
    console.log(`\n🔄 Resent OTP for user ${userId}: ${otp}\n`);
    
    res.json({ 
      success: true, 
      message: 'New OTP sent to your mobile number',
      expiresIn: 300
    });
    
  } catch (error) {
    console.error('OTP resend error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to resend OTP. Please try again.' 
    });
  }
});

// Send OTP for phone verification (registration)
router.post('/send-phone', async (req, res) => {
  try {
    const { phone, purpose } = req.body;
    
    if (!phone || !purpose) {
      return res.status(400).json({
        success: false,
        error: 'Phone number and purpose are required'
      });
    }
    
    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Store OTP with phone as key for registration
    const otpData = {
      otp: otp,
      phone: phone,
      purpose: purpose,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
      attempts: 0
    };
    
    otpStore.set(phone, otpData);
    
    // Log OTP for development (remove in production)
    console.log(`\n🔐 Registration OTP for ${phone}: ${otp}`);
    console.log(`Purpose: ${purpose}`);
    console.log(`Expires at: ${otpData.expiresAt}\n`);
    
    res.json({ 
      success: true, 
      message: 'OTP sent to your phone number',
      expiresIn: 300
    });
    
  } catch (error) {
    console.error('Phone OTP send error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to send OTP. Please try again.' 
    });
  }
});

// Verify phone OTP (registration)
router.post('/verify-phone', async (req, res) => {
  try {
    const { phone, otp, purpose } = req.body;
    
    if (!phone || !otp || !purpose) {
      return res.status(400).json({
        success: false,
        error: 'Phone, OTP and purpose are required'
      });
    }
    
    const storedOtpData = otpStore.get(phone);
    
    if (!storedOtpData) {
      return res.status(400).json({ 
        success: false,
        error: 'No OTP found. Please request a new OTP.' 
      });
    }
    
    // Check if OTP expired
    if (new Date() > storedOtpData.expiresAt) {
      otpStore.delete(phone);
      return res.status(400).json({ 
        success: false,
        error: 'OTP expired. Please request a new OTP.' 
      });
    }
    
    // Check attempt limit
    if (storedOtpData.attempts >= 3) {
      otpStore.delete(phone);
      return res.status(400).json({ 
        success: false,
        error: 'Too many failed attempts. Please request a new OTP.' 
      });
    }
    
    // Verify OTP
    if (storedOtpData.otp === otp && storedOtpData.purpose === purpose) {
      // OTP verified successfully
      otpStore.delete(phone);
      
      console.log(`✅ Phone OTP verified successfully for ${phone}`);
      
      res.json({ 
        success: true, 
        message: 'Phone number verified successfully'
      });
    } else {
      // Increment attempt count
      storedOtpData.attempts++;
      otpStore.set(phone, storedOtpData);
      
      res.status(400).json({ 
        success: false,
        error: `Invalid OTP. ${3 - storedOtpData.attempts} attempts remaining.`
      });
    }
  } catch (error) {
    console.error('Phone OTP verify error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to verify OTP. Please try again.' 
    });
  }
});

// Cleanup expired OTPs every minute
setInterval(() => {
  const now = new Date();
  for (const [key, otpData] of otpStore.entries()) {
    if (now > otpData.expiresAt) {
      otpStore.delete(key);
      console.log(`🗑️ Cleaned up expired OTP for ${key}`);
    }
  }
}, 60000);

module.exports = router;