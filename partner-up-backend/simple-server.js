const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 8080;

// CORS configuration
app.use(cors({
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Partner Up API is running!', status: 'OK' });
});

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString(), service: 'Partner Up API' });
});

// Auth endpoints
app.post('/api/auth/register', (req, res) => {
  const { name, email, phone, password } = req.body;
  
  if (!name || !email || !phone || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  
  const mockUser = {
    id: 1,
    name,
    email,
    phone,
    kycStatus: 'pending',
    subscription: { type: 'free', tripsUsed: 0, maxTrips: 3 }
  };
  
  const token = 'mock_token_' + Date.now();
  
  res.status(201).json({ 
    success: true, 
    message: 'User registered successfully',
    data: { user: mockUser, token }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  
  const mockUser = {
    id: 1,
    name: 'John Doe',
    email,
    phone: '+91-9876543210',
    kycStatus: 'verified',
    rating: 4.8,
    tripsCompleted: 12,
    subscription: { type: 'premium', tripsUsed: 8 }
  };
  
  const token = 'mock_token_' + Date.now();
  
  res.json({ 
    success: true, 
    message: 'Login successful',
    data: { user: mockUser, token }
  });
});

// User profile endpoint
app.get('/api/users/profile', (req, res) => {
  const authHeader = req.header('Authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access denied - No valid token provided' });
  }
  
  const mockUser = {
    id: 1,
    name: 'John Doe',
    email: 'john@test.com',
    phone: '+91-9876543210',
    kycStatus: 'verified',
    rating: 4.8,
    tripsCompleted: 12,
    trustScore: 85,
    subscription: { type: 'premium', tripsUsed: 8 },
    createdAt: new Date().toISOString()
  };
  
  res.json({ success: true, data: mockUser });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Partner Up Simple Server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔐 Test login page: Open test-frontend.html in browser`);
});