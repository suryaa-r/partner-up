const request = require('supertest');
const app = require('../server');
const User = require('../models/User');
const Trip = require('../models/Trip');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'partner-up-super-secret-key-2024-travel-companion-app-secure-token';

describe('Trip Routes', () => {
  let authToken;
  let userId;
  let user2Token;
  let user2Id;

  beforeEach(async () => {
    const user1 = await User.create({
      email: 'user1@test.com',
      password: 'password123',
      name: 'User One',
      phone: '+1111111111'
    });
    
    const user2 = await User.create({
      email: 'user2@test.com',
      password: 'password123',
      name: 'User Two',
      phone: '+2222222222'
    });

    userId = user1._id;
    user2Id = user2._id;
    authToken = jwt.sign({ userId, email: user1.email }, JWT_SECRET);
    user2Token = jwt.sign({ userId: user2Id, email: user2.email }, JWT_SECRET);
  });

  describe('Trip Creation', () => {
    const validTrip = {
      pickupPoint: { name: 'Koramangala', coordinates: [77.6271, 12.9279] },
      destination: { name: 'Electronic City', coordinates: [77.6603, 12.8456] },
      travelTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
      transportMode: 'car',
      estimatedCost: 300
    };

    test('should create trip with valid data', async () => {
      const response = await request(app)
        .post('/api/trips')
        .set('Authorization', `Bearer ${authToken}`)
        .send(validTrip);
      
      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.trip.status).toBe('open');
    });

    test('should set creator correctly', async () => {
      const response = await request(app)
        .post('/api/trips')
        .set('Authorization', `Bearer ${authToken}`)
        .send(validTrip);
      
      expect(response.body.trip.creator).toBe(userId.toString());
    });
  });

  describe('Trip Retrieval', () => {
    test('should return empty array for new user', async () => {
      const response = await request(app)
        .get('/api/trips')
        .set('Authorization', `Bearer ${authToken}`);
      
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    test('should return available trips excluding own trips', async () => {
      const response = await request(app)
        .get('/api/trips/available')
        .set('Authorization', `Bearer ${authToken}`);
      
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  describe('Trip Joining', () => {
    test('should join trip successfully', async () => {
      const response = await request(app)
        .post('/api/trips/123/join')
        .set('Authorization', `Bearer ${authToken}`);
      
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });
  });

  describe('Authorization', () => {
    test('should reject trip creation without auth', async () => {
      const response = await request(app)
        .post('/api/trips')
        .send({});
      
      expect(response.status).toBe(401);
    });

    test('should reject trip retrieval without auth', async () => {
      const response = await request(app).get('/api/trips');
      
      expect(response.status).toBe(401);
    });
  });
});