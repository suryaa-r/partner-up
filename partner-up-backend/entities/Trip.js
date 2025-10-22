class Trip {
  constructor(data) {
    this.id = data._id || data.id;
    this.userId = data.userId;
    this.from = data.from;
    this.to = data.to;
    this.date = data.date;
    this.time = data.time;
    this.seats = data.seats;
    this.cost = data.cost;
    this.status = data.status || 'active';
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      from: this.from,
      to: this.to,
      date: this.date,
      time: this.time,
      seats: this.seats,
      cost: this.cost,
      status: this.status,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}

module.exports = Trip;