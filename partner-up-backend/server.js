const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');
require('dotenv').config();

// Basic environment setup
if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = 'partner-up-secret-key-2024-secure';
}

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const tripRoutes = require('./routes/trips');
const matchRoutes = require('./routes/matches');
const paymentRoutes = require('./routes/payments');
const sosRoutes = require('./routes/sos');

const app = express();
const PORT = process.env.PORT || 8080;

// Security middleware
const isProduction = process.env.NODE_ENV === 'production';

app.use(helmet({
  crossOriginEmbedderPolicy: false,
  contentSecurityPolicy: isProduction ? {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
      fontSrc: ["'self'"],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"]
    }
  } : false,
  hsts: isProduction ? {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  } : false
}));

// CORS configuration
app.use(cors({
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Handle preflight requests
app.options('*', cors());



// Rate limiting disabled for development

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString(), service: 'Partner Up API' });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Partner Up API is running!', status: 'OK' });
});

// Readiness check
app.get('/api/ready', async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.db.admin().ping();
      res.json({ status: 'Ready', database: 'Connected', timestamp: new Date().toISOString() });
    } else {
      res.json({ status: 'Ready', database: 'Disconnected', timestamp: new Date().toISOString() });
    }
  } catch (error) {
    res.json({ status: 'Ready', database: 'Error', error: error.message, timestamp: new Date().toISOString() });
  }
});

// Database connection with proper error handling
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/partner-up', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('✅ MongoDB connected successfully');
}).catch(err => {
  console.error('❌ MongoDB connection failed:', err.message);
  process.exit(1);
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/trips', tripRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/sos', sosRoutes);

// Chat routes
const chatRoutes = require('./routes/chat');
app.use('/api/chat', chatRoutes);

// Upload routes
const uploadRoutes = require('./routes/upload');
app.use('/api/upload', uploadRoutes);

// OTP routes
const otpRoutes = require('./routes/otp');
app.use('/api/otp', otpRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', {
    message: err.message,
    stack: isProduction ? undefined : err.stack,
    url: req.url,
    method: req.method,
    timestamp: new Date().toISOString()
  });
  
  const statusCode = err.statusCode || 500;
  const message = isProduction && statusCode === 500 
    ? 'Internal server error' 
    : err.message || 'Something went wrong!';
    
  res.status(statusCode).json({ error: message });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT} (${process.env.NODE_ENV || 'development'})`);
});

// Socket.io for real-time features
const io = require('socket.io')(server, {
  cors: {
    origin: true,
    methods: ['GET', 'POST']
  }
});

app.set('io', io);

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('join-trip', (tripId) => {
    if (tripId && typeof tripId === 'string') {
      socket.join(tripId);
    }
  });
  
  socket.on('location-update', (data) => {
    if (data && data.tripId) {
      socket.to(data.tripId).emit('partner-location', data);
    }
  });
  
  socket.on('sos-alert', (data) => {
    if (data) {
      io.emit('emergency-alert', data);
    }
  });
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Graceful shutdown
const gracefulShutdown = (signal) => {
  console.log(`\n🛑 Received ${signal}. Starting graceful shutdown...`);
  
  server.close(() => {
    console.log('✅ HTTP server closed');
    
    mongoose.connection.close(false, () => {
      console.log('✅ MongoDB connection closed');
      
      io.close(() => {
        console.log('✅ Socket.IO server closed');
        process.exit(0);
      });
    });
  });
  
  setTimeout(() => {
    console.error('❌ Forced shutdown after timeout');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

module.exports = app;

