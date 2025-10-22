const request = require('supertest');
const app = require('../server');
const User = require('../models/User');
const Trip = require('../models/Trip');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'partner-up-super-secret-key-2024-travel-companion-app-secure-token';

describe('Partner Up API', () => {
  let authToken;
  let userId;
  let testUser;

  beforeEach(async () => {
    testUser = {
      email: 'test@example.com',
      password: 'password123',
      name: 'Test User',
      phone: '+1234567890'
    };
  });

  describe('Health Checks', () => {
    test('GET /api/health - should return OK status', async () => {
      const response = await request(app).get('/api/health');
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('OK');
    });

    test('GET /api/ready - should return readiness status', async () => {
      const response = await request(app).get('/api/ready');
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('Ready');
    });
  });

  describe('Authentication', () => {
    test('POST /api/auth/register - should create new user', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send(testUser);
      
      expect(response.status).toBe(201);
      expect(response.body.token).toBeDefined();
      expect(response.body.user.email).toBe(testUser.email);
      expect(response.body.user.kycStatus).toBe('pending');
    });

    test('POST /api/auth/register - should reject duplicate email', async () => {
      await User.create(testUser);
      
      const response = await request(app)
        .post('/api/auth/register')
        .send(testUser);
      
      expect(response.status).toBe(400);
      expect(response.body.error).toContain('already exists');
    });

    test('POST /api/auth/login - should authenticate user', async () => {
      const user = await User.create(testUser);
      
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: testUser.email,
          password: testUser.password
        });
      
      expect(response.status).toBe(200);
      expect(response.body.token).toBeDefined();
      expect(response.body.user.id).toBe(user._id.toString());
    });

    test('POST /api/auth/login - should reject invalid credentials', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'wrong@example.com',
          password: 'wrongpassword'
        });
      
      expect(response.status).toBe(401);
      expect(response.body.error).toBe('Invalid credentials');
    });
  });

  describe('User Profile', () => {
    beforeEach(async () => {
      const user = await User.create(testUser);
      userId = user._id;
      authToken = jwt.sign({ userId, email: user.email }, JWT_SECRET);
    });

    test('GET /api/users/profile - should return user profile', async () => {
      const response = await request(app)
        .get('/api/users/profile')
        .set('Authorization', `Bearer ${authToken}`);
      
      expect(response.status).toBe(200);
      expect(response.body.user.email).toBe(testUser.email);
      expect(response.body.user.password).toBeUndefined();
    });

    test('GET /api/users/profile - should reject unauthorized access', async () => {
      const response = await request(app).get('/api/users/profile');
      
      expect(response.status).toBe(401);
    });

    test('PUT /api/users/profile - should update user profile', async () => {
      const updateData = { name: 'Updated Name' };
      
      const response = await request(app)
        .put('/api/users/profile')
        .set('Authorization', `Bearer ${authToken}`)
        .send(updateData);
      
      expect(response.status).toBe(200);
      expect(response.body.name).toBe('Updated Name');
    });
  });

  describe('Trips', () => {
    beforeEach(async () => {
      const user = await User.create(testUser);
      userId = user._id;
      authToken = jwt.sign({ userId, email: user.email }, JWT_SECRET);
    });

    test('POST /api/trips - should create new trip', async () => {
      const tripData = {
        pickupPoint: { name: 'Koramangala', coordinates: [77.6271, 12.9279] },
        destination: { name: 'Electronic City', coordinates: [77.6603, 12.8456] },
        travelTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
        transportMode: 'car',
        estimatedCost: 300
      };
      
      const response = await request(app)
        .post('/api/trips')
        .set('Authorization', `Bearer ${authToken}`)
        .send(tripData);
      
      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.trip.creator).toBe(userId.toString());
    });

    test('GET /api/trips - should return user trips', async () => {
      const response = await request(app)
        .get('/api/trips')
        .set('Authorization', `Bearer ${authToken}`);
      
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    test('POST /api/trips - should reject unauthorized access', async () => {
      const response = await request(app)
        .post('/api/trips')
        .send({});
      
      expect(response.status).toBe(401);
    });
  });

  describe('Error Handling', () => {
    test('should return 404 for non-existent routes', async () => {
      const response = await request(app).get('/api/nonexistent');
      
      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Route not found');
    });
  });
});

describe('Socket.IO', () => {
  test('should handle socket connections', (done) => {
    const io = require('socket.io-client');
    const client = io('http://localhost:5000');
    
    client.on('connect', () => {
      client.disconnect();
      done();
    });
  });
});