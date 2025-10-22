const UserService = require('../services/UserService');

class UserController {
  async register(req, res, next) {
    try {
      const user = await UserService.createUser(req.body);
      res.status(201).send({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { phone, email, password } = req.body;
      const identifier = phone || email; // Use phone if provided, otherwise email
      const result = await UserService.authenticateUser(identifier, password);
      res.send({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async getProfile(req, res, next) {
    try {
      const user = await UserService.getUserById(req.user.userId);
      res.send({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }

  async updateProfile(req, res, next) {
    try {
      const user = await UserService.updateUser(req.user.userId, req.body);
      res.send({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }

  async deleteProfile(req, res, next) {
    try {
      const result = await UserService.deleteUser(req.user.userId);
      res.send({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async getAllUsers(req, res, next) {
    try {
      const { limit = 10, offset = 0, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
      const result = await UserService.getAllUsers(
        parseInt(limit), 
        parseInt(offset), 
        sortBy, 
        sortOrder
      );
      res.send({ 
        success: true, 
        data: result.users, 
        pagination: {
          total: result.total,
          limit: parseInt(limit),
          offset: parseInt(offset),
          pages: Math.ceil(result.total / parseInt(limit))
        }
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new UserController();