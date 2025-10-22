const UserRepository = require('../repositories/UserRepository');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class UserService {
  async createUser(userData) {
    const existingUser = await UserRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new Error('User already exists');
    }
    return await UserRepository.create(userData);
  }

  async authenticateUser(identifier, password) {
    const userModel = require('../models/User');
    const mongoose = require('mongoose');
    
    if (mongoose.connection.readyState !== 1) {
      // Mock authentication when DB unavailable
      const JWT_SECRET = process.env.JWT_SECRET || 'partner-up-secret-key-2024-secure';
      const mockUser = {
        _id: 'mock-user-id',
        email: identifier.includes('@') ? identifier : 'user@example.com',
        name: 'Test User',
        phone: identifier.includes('@') ? '1234567890' : identifier
      };
      const token = jwt.sign({ userId: mockUser._id, email: mockUser.email }, JWT_SECRET, { expiresIn: '7d' });
      return { user: mockUser, token };
    }
    
    // Try to find user by phone or email
    const user = await userModel.findOne({ 
      $or: [{ phone: identifier }, { email: identifier }]
    });
    if (!user || !(await user.comparePassword(password))) {
      throw new Error('Invalid credentials');
    }
    
    const JWT_SECRET = process.env.JWT_SECRET || 'partner-up-secret-key-2024-secure';
    const token = jwt.sign({ userId: user._id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    const userData = await UserRepository.findById(user._id);
    return { user: userData, token };
  }

  async getUserById(id) {
    const user = await UserRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  async updateUser(id, updateData) {
    const user = await UserRepository.update(id, updateData);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  async deleteUser(id) {
    const result = await UserRepository.delete(id);
    if (!result) {
      throw new Error('User not found');
    }
    return { message: 'User deleted successfully' };
  }

  async getAllUsers(limit, offset, sortBy, sortOrder) {
    return await UserRepository.findAll(limit, offset, sortBy, sortOrder);
  }
}

module.exports = new UserService();