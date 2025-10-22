const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = 8080;

// Middleware
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// In-memory storage for demo
const users = [];
const trips = [];

// Create test user
const createTestUser = async () => {
  const hashedPassword = await bcrypt.hash('password123', 10);
  users.push({
    id: '1',
    name: 'Test User',
    email: 'test@example.com',
    phone: '+1234567890',
    password: hashedPassword,
    phoneVerified: true,
    kycStatus: 'verified'
  });
  console.log('✅ Test user created');
};

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { phone, email, password } = req.body;
    const identifier = phone || email;
    
    const user = users.find(u => u.phone === identifier || u.email === identifier);
    if (!user) {
      return res.status(401).json({ success: false, error: 'User not found' });
    }
    
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ success: false, error: 'Invalid password' });
    }
    
    const token = 'demo-token-' + Date.now();
    const { password: _, ...userWithoutPassword } = user;
    
    res.json({ 
      success: true, 
      data: { 
        user: userWithoutPassword, 
        token 
      } 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    
    if (users.find(u => u.email === email || u.phone === phone)) {
      return res.status(400).json({ success: false, error: 'User already exists' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: String(users.length + 1),
      name,
      email,
      phone,
      password: hashedPassword,
      phoneVerified: true,
      kycStatus: 'pending'
    };
    
    users.push(newUser);
    const { password: _, ...userWithoutPassword } = newUser;
    
    res.status(201).json({ success: true, data: userWithoutPassword });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/trips', (req, res) => {
  try {
    const newTrip = {
      id: String(trips.length + 1),
      ...req.body,
      createdAt: new Date()
    };
    trips.push(newTrip);
    res.status(201).json({ success: true, data: newTrip });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/trips', (req, res) => {
  res.json({ success: true, data: trips });
});

app.post('/api/otp/send-phone', (req, res) => {
  res.json({ success: true, message: 'OTP sent (demo mode)' });
});

app.post('/api/otp/verify-phone', (req, res) => {
  res.json({ success: true, message: 'OTP verified (demo mode)' });
});

app.get('/api/users/profile', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'No token provided' });
  }
  
  const token = authHeader.split(' ')[1];
  if (!token.startsWith('demo-token-')) {
    return res.status(401).json({ success: false, error: 'Invalid token' });
  }
  
  const user = users.find(u => u.id === '1');
  if (!user) {
    return res.status(404).json({ success: false, error: 'User not found' });
  }
  
  const { password: _, ...userWithoutPassword } = user;
  res.json({ success: true, data: userWithoutPassword });
});

// Start server
app.listen(PORT, async () => {
  console.log(`🚀 Simple server running on http://localhost:${PORT}`);
  await createTestUser();
  console.log('📱 Test login: +1234567890 / password123');
});