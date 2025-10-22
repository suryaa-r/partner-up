// Simple in-memory database for development
class MemoryDB {
  constructor() {
    this.users = new Map();
    this.trips = new Map();
    this.matches = new Map();
    this.chats = new Map();
  }

  // User operations
  createUser(userData) {
    const id = Date.now().toString();
    const user = { _id: id, ...userData, createdAt: new Date() };
    this.users.set(id, user);
    return user;
  }

  findUser(query) {
    for (const user of this.users.values()) {
      if (this.matchesQuery(user, query)) {
        return user;
      }
    }
    return null;
  }

  // Trip operations
  createTrip(tripData) {
    const id = Date.now().toString();
    const trip = { _id: id, ...tripData, createdAt: new Date() };
    this.trips.set(id, trip);
    return trip;
  }

  findTrips(query = {}) {
    const results = [];
    for (const trip of this.trips.values()) {
      if (this.matchesQuery(trip, query)) {
        results.push(trip);
      }
    }
    return results;
  }

  // Helper method to match queries
  matchesQuery(item, query) {
    for (const [key, value] of Object.entries(query)) {
      if (item[key] !== value) {
        return false;
      }
    }
    return true;
  }

  // Health check
  isConnected() {
    return true;
  }
}

module.exports = new MemoryDB();