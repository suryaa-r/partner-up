const TripModel = require('../models/Trip');

class TripRepository {
  async create(tripData) {
    console.log('TripRepository.create called with:', tripData);
    
    const mongoose = require('mongoose');
    console.log('MongoDB connection state:', mongoose.connection.readyState);
    
    if (mongoose.connection.readyState !== 1) {
      console.log('DB unavailable, returning mock trip');
      const mockTrip = {
        _id: Date.now().toString(),
        ...tripData,
        status: 'open',
        createdAt: new Date(),
        updatedAt: new Date()
      };
      console.log('Mock trip created:', mockTrip);
      return mockTrip;
    }
    
    try {
      console.log('Creating trip in database...');
      const trip = new TripModel(tripData);
      console.log('Trip model created:', trip);
      
      const savedTrip = await trip.save();
      console.log('Trip saved to database:', savedTrip);
      
      const result = savedTrip.toObject();
      console.log('Returning trip object:', result);
      return result;
    } catch (error) {
      console.error('TripRepository.create database error:', error);
      throw error;
    }
  }

  async findById(id) {
    const trip = await TripModel.findById(id);
    return trip ? trip.toObject() : null;
  }

  async update(id, updateData) {
    const trip = await TripModel.findByIdAndUpdate(id, updateData, { new: true });
    return trip ? trip.toObject() : null;
  }

  async delete(id) {
    return await TripModel.findByIdAndDelete(id);
  }

  async findAll(limit = 10, offset = 0, sortBy = 'createdAt', sortOrder = 'desc') {
    const sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };
    const trips = await TripModel.find().sort(sort).limit(limit).skip(offset);
    const total = await TripModel.countDocuments();
    return { trips: trips.map(trip => trip.toObject()), total };
  }

  async findActiveTrips(limit = 10, offset = 0, sortBy = 'createdAt', sortOrder = 'desc') {
    const sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };
    const trips = await TripModel.find({ status: 'open' }).sort(sort).limit(limit).skip(offset);
    const total = await TripModel.countDocuments({ status: 'open' });
    return { trips: trips.map(trip => trip.toObject()), total };
  }

  async findByUserId(userId, limit = 10, offset = 0, sortBy = 'createdAt', sortOrder = 'desc') {
    const sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };
    const trips = await TripModel.find({ creator: userId }).sort(sort).limit(limit).skip(offset);
    const total = await TripModel.countDocuments({ creator: userId });
    return { trips: trips.map(trip => trip.toObject()), total };
  }
}

}

module.exports = new TripRepository();