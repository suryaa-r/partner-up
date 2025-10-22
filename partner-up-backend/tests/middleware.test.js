const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'partner-up-super-secret-key-2024-travel-companion-app-secure-token';

describe('Auth Middleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      header: jest.fn()
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    next = jest.fn();
  });

  test('should reject request without token', async () => {
    req.header.mockReturnValue(null);
    
    await auth(req, res, next);
    
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ error: 'Access denied. No token provided.' });
    expect(next).not.toHaveBeenCalled();
  });

  test('should reject invalid token format', async () => {
    req.header.mockReturnValue('InvalidToken');
    
    await auth(req, res, next);
    
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ error: 'Invalid token format' });
  });

  test('should reject invalid token', async () => {
    req.header.mockReturnValue('Bearer invalidtoken');
    
    await auth(req, res, next);
    
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ error: 'Invalid token' });
  });

  test('should accept valid token and set user', async () => {
    const user = await User.create({
      email: 'middleware@test.com',
      password: 'password123',
      name: 'Middleware Test',
      phone: '+9999999999'
    });

    const token = jwt.sign({ userId: user._id, email: user.email }, JWT_SECRET);
    req.header.mockReturnValue(`Bearer ${token}`);
    
    await auth(req, res, next);
    
    expect(req.user).toBeDefined();
    expect(req.user.id).toBe(user._id.toString());
    expect(next).toHaveBeenCalled();
  });

  test('should handle user not found', async () => {
    const fakeUserId = '507f1f77bcf86cd799439011';
    const token = jwt.sign({ userId: fakeUserId, email: 'fake@test.com' }, JWT_SECRET);
    req.header.mockReturnValue(`Bearer ${token}`);
    
    await auth(req, res, next);
    
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ error: 'User not found' });
  });
});