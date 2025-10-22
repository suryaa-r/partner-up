const TripRepository = require('../repositories/TripRepository');

class TripService {
  async createTrip(tripData) {
    console.log('TripService.createTrip called with:', tripData);
    try {
      const result = await TripRepository.create(tripData);
      console.log('TripService.createTrip result:', result);
      return result;
    } catch (error) {
      console.error('TripService.createTrip error:', error);
      throw error;
    }
  }

  async getTripById(id) {
    const trip = await TripRepository.findById(id);
    if (!trip) {
      throw new Error('Trip not found');
    }
    return trip;
  }

  async getTripsByUserId(userId, limit, offset, sortBy, sortOrder) {
    return await TripRepository.findByUserId(userId, limit, offset, sortBy, sortOrder);
  }

  async updateTrip(id, updateData) {
    const trip = await TripRepository.update(id, updateData);
    if (!trip) {
      throw new Error('Trip not found');
    }
    return trip;
  }

  async deleteTrip(id) {
    const result = await TripRepository.delete(id);
    if (!result) {
      throw new Error('Trip not found');
    }
    return { message: 'Trip deleted successfully' };
  }

  async getAllTrips(limit, offset, sortBy, sortOrder) {
    return await TripRepository.findAll(limit, offset, sortBy, sortOrder);
  }

  async getActiveTrips(limit, offset, sortBy, sortOrder) {
    return await TripRepository.findActiveTrips(limit, offset, sortBy, sortOrder);
  }

  async searchTrips(from, to, date, limit = 10, offset = 0, sortBy = 'createdAt', sortOrder = 'desc') {
    const result = await TripRepository.findActiveTrips(limit * 10, 0, sortBy, sortOrder);
    let filteredTrips = result.trips;
    
    if (from) {
      filteredTrips = filteredTrips.filter(trip => 
        trip.from && trip.from.toLowerCase().includes(from.toLowerCase())
      );
    }
    
    if (to) {
      filteredTrips = filteredTrips.filter(trip => 
        trip.to && trip.to.toLowerCase().includes(to.toLowerCase())
      );
    }
    
    if (date) {
      filteredTrips = filteredTrips.filter(trip => 
        trip.date === date
      );
    }
    
    const total = filteredTrips.length;
    const paginatedTrips = filteredTrips.slice(offset, offset + limit);
    
    return {
      trips: paginatedTrips,
      total: total
    };
  }
}

module.exports = new TripService();