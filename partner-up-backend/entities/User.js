class User {
  constructor(data) {
    this.id = data._id || data.id;
    this.name = data.name;
    this.email = data.email;
    this.phone = data.phone;
    this.kycStatus = data.kycStatus || 'pending';
    this.rating = data.rating || 0;
    this.trustScore = data.trustScore || 0;
    this.isActive = data.isActive !== undefined ? data.isActive : true;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      kycStatus: this.kycStatus,
      rating: this.rating,
      trustScore: this.trustScore,
      isActive: this.isActive,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}

module.exports = User;