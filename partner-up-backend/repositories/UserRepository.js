const UserModel = require('../models/User');
const User = require('../entities/User');

class UserRepository {
  async create(userData) {
    const user = new UserModel(userData);
    const savedUser = await user.save();
    return new User(savedUser);
  }

  async findById(id) {
    const user = await UserModel.findById(id);
    return user ? new User(user) : null;
  }

  async findByEmail(email) {
    const user = await UserModel.findOne({ email });
    return user ? new User(user) : null;
  }

  async findByPhone(phone) {
    const user = await UserModel.findOne({ phone });
    return user ? new User(user) : null;
  }

  async update(id, updateData) {
    const user = await UserModel.findByIdAndUpdate(id, updateData, { new: true });
    return user ? new User(user) : null;
  }

  async delete(id) {
    return await UserModel.findByIdAndDelete(id);
  }

  async findAll(limit = 10, offset = 0, sortBy = 'createdAt', sortOrder = 'desc') {
    const sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };
    const users = await UserModel.find().sort(sort).limit(limit).skip(offset);
    const total = await UserModel.countDocuments();
    return { users: users.map(user => new User(user)), total };
  }
}

module.exports = new UserRepository();