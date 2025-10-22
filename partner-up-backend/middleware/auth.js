const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'partner-up-secret-key-2024-secure';

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Access denied - No valid token provided' });
    }

    const token = authHeader.replace('Bearer ', '');
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Check MongoDB connection
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState === 1) {
      // Verify user still exists if DB is available
      try {
        const user = await User.findById(decoded.userId).select('-password');
        if (!user) {
          return res.status(401).json({ error: 'User not found' });
        }
        req.user = { id: decoded.userId, userId: decoded.userId, ...user.toObject() };
      } catch (dbError) {
        // If DB query fails, still allow with basic user info
        req.user = { id: decoded.userId, userId: decoded.userId, email: decoded.email || 'user@example.com' };
      }
    } else {
      // DB unavailable - use token data only
      req.user = { id: decoded.userId, userId: decoded.userId, email: decoded.email || 'user@example.com' };
    }
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid token format' });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token has expired' });
    }
    console.error('Auth middleware error:', error.message);
    res.status(401).json({ error: 'Authentication failed' });
  }
};