const User = require('../models/User');
const Trip = require('../models/Trip');

describe('User Model', () => {
  test('should hash password before saving', async () => {
    const userData = {
      email: 'model@test.com',
      password: 'plaintext123',
      name: 'Model Test',
      phone: '+1122334455'
    };

    const user = await User.create(userData);
    
    expect(user.password).not.toBe('plaintext123');
    expect(user.password.length).toBeGreaterThan(20);
  });

  test('should compare passwords correctly', async () => {
    const user = await User.create({
      email: 'compare@test.com',
      password: 'testpassword',
      name: 'Compare Test',
      phone: '+5566778899'
    });

    const isMatch = await user.comparePassword('testpassword');
    const isNotMatch = await user.comparePassword('wrongpassword');
    
    expect(isMatch).toBe(true);
    expect(isNotMatch).toBe(false);
  });

  test('should set default values correctly', async () => {
    const user = await User.create({
      email: 'defaults@test.com',
      password: 'password123',
      name: 'Defaults Test',
      phone: '+9988776655'
    });

    expect(user.kycStatus).toBe('pending');
    expect(user.rating).toBe(0);
    expect(user.subscription.type).toBe('free');
    expect(user.subscription.tripsUsed).toBe(0);
    expect(user.subscription.maxTrips).toBe(3);
    expect(user.createdAt).toBeDefined();
  });

  test('should validate required fields', async () => {
    try {
      await User.create({
        email: 'incomplete@test.com'
      });
    } catch (error) {
      expect(error.name).toBe('ValidationError');
    }
  });
});

describe('Trip Model', () => {
  let userId;

  beforeEach(async () => {
    const user = await User.create({
      email: 'trip@test.com',
      password: 'password123',
      name: 'Trip Test',
      phone: '+1357924680'
    });
    userId = user._id;
  });

  test('should create trip with required fields', async () => {
    const tripData = {
      creator: userId,
      pickupPoint: { name: 'Start Point', coordinates: [77.6271, 12.9279] },
      destination: { name: 'End Point', coordinates: [77.6603, 12.8456] },
      travelTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
      transportMode: 'car',
      estimatedCost: 300
    };

    const trip = await Trip.create(tripData);
    
    expect(trip.creator).toEqual(userId);
    expect(trip.status).toBe('open');
    expect(trip.pickupPoint.name).toBe('Start Point');
    expect(trip.createdAt).toBeDefined();
  });

  test('should set default status to open', async () => {
    const trip = await Trip.create({
      creator: userId,
      pickupPoint: { name: 'Test', coordinates: [0, 0] },
      destination: { name: 'Test', coordinates: [1, 1] },
      travelTime: new Date(),
      transportMode: 'car',
      estimatedCost: 100
    });

    expect(trip.status).toBe('open');
  });

  test('should validate transport mode enum', async () => {
    try {
      await Trip.create({
        creator: userId,
        pickupPoint: { name: 'Test', coordinates: [0, 0] },
        destination: { name: 'Test', coordinates: [1, 1] },
        travelTime: new Date(),
        transportMode: 'invalid_mode',
        estimatedCost: 100
      });
    } catch (error) {
      expect(error.name).toBe('ValidationError');
    }
  });
});