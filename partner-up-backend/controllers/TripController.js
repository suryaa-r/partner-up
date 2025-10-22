const TripService = require('../services/TripService');

class TripController {
  async createTrip(req, res, next) {
    try {
      console.log('TripController.createTrip called');
      console.log('Request body:', req.body);
      console.log('User:', req.user);
      
      const tripData = { 
        ...req.body, 
        creator: req.user.userId || req.user.id
      };
      
      console.log('Trip data to create:', tripData);
      
      const trip = await TripService.createTrip(tripData);
      
      console.log('Trip created successfully:', trip);
      
      res.status(201).json({ success: true, data: trip, message: 'Trip created successfully' });
    } catch (error) {
      console.error('TripController.createTrip error:', error);
      res.status(500).json({ error: error.message || 'Failed to create trip' });
    }
  }

  async getTrip(req, res, next) {
    try {
      const trip = await TripService.getTripById(req.params.id);
      res.json({ success: true, data: trip });
    } catch (error) {
      console.error('Get trip error:', error);
      if (error.message === 'Trip not found') {
        res.status(404).json({ error: 'Trip not found' });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  }

  async getUserTrips(req, res, next) {
    try {
      const { limit = 10, offset = 0, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
      const result = await TripService.getTripsByUserId(
        req.user.userId, 
        parseInt(limit), 
        parseInt(offset), 
        sortBy, 
        sortOrder
      );
      res.send({ 
        success: true, 
        data: result.trips, 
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

  async updateTrip(req, res, next) {
    try {
      const trip = await TripService.updateTrip(req.params.id, req.body);
      res.send({ success: true, data: trip });
    } catch (error) {
      next(error);
    }
  }

  async deleteTrip(req, res, next) {
    try {
      const result = await TripService.deleteTrip(req.params.id);
      res.send({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async getAllTrips(req, res, next) {
    try {
      const { limit = 10, offset = 0, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
      const result = await TripService.getAllTrips(
        parseInt(limit), 
        parseInt(offset), 
        sortBy, 
        sortOrder
      );
      res.send({ 
        success: true, 
        data: result.trips, 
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

  async searchTrips(req, res, next) {
    try {
      const { from, to, date, limit = 10, offset = 0, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
      const result = await TripService.searchTrips(
        from, 
        to, 
        date, 
        parseInt(limit), 
        parseInt(offset), 
        sortBy, 
        sortOrder
      );
      res.send({ 
        success: true, 
        data: result.trips, 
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

  async getActiveTrips(req, res, next) {
    try {
      const { limit = 10, offset = 0, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
      const result = await TripService.getActiveTrips(
        parseInt(limit), 
        parseInt(offset), 
        sortBy, 
        sortOrder
      );
      res.send({ 
        success: true, 
        data: result.trips, 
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

module.exports = new TripController();