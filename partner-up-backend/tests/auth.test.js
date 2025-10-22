const request = require('supertest');
const app = require('../server');
const User = require('../models/User');

describe('Authentication Routes', () => {
  const validUser = {
    email: 'auth@test.com',
    password: 'password123',
    name: 'Auth Test',
    phone: '+1234567890'
  };

  describe('Registration Validation', () => {
    test('should reject registration with missing fields', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({ email: 'test@test.com' });
      
      expect(response.status).toBe(400);
      expect(response.body.error).toContain('required');
    });

    test('should reject short password', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({ ...validUser, password: '123' });
      
      expect(response.status).toBe(400);
      expect(response.body.error).toContain('6 characters');
    });

    test('should reject duplicate phone number', async () => {
      await User.create(validUser);
      
      const response = await request(app)
        .post('/api/auth/register')
        .send({ ...validUser, email: 'different@test.com' });
      
      expect(response.status).toBe(400);
      expect(response.body.error).toContain('phone number already exists');
    });
  });

  describe('Login Security', () => {
    beforeEach(async () => {
      await User.create(validUser);
    });

    test('should update lastSeen on successful login', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: validUser.email,
          password: validUser.password
        });
      
      expect(response.status).toBe(200);
      
      const user = await User.findOne({ email: validUser.email });
      expect(user.lastSeen).toBeDefined();
    });

    test('should return user subscription info on login', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: validUser.email,
          password: validUser.password
        });
      
      expect(response.body.user.subscription).toBeDefined();
      expect(response.body.user.subscription.type).toBe('free');
      expect(response.body.user.subscription.maxTrips).toBe(3);
    });
  });
});