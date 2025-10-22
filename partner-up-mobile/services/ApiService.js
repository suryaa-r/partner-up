import { API_CONFIG, ENDPOINTS } from '../config';

class ApiService {
  constructor() {
    this.baseURL = API_CONFIG.API_BASE_URL;
    this.token = null;
  }

  setAuthToken(token) {
    this.token = token;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    if (this.token) {
      config.headers.Authorization = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`Backend connection failed: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API Request failed - Backend connection required:', error);
      throw new Error('Backend connection required. Please ensure the server is running.');
    }
  }

  // Authentication
  async register(userData) {
    return this.request(ENDPOINTS.REGISTER, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(credentials) {
    return this.request(ENDPOINTS.LOGIN, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  // User Management
  async getProfile() {
    return this.request(ENDPOINTS.PROFILE);
  }

  async updateProfile(profileData) {
    return this.request(ENDPOINTS.UPDATE_PROFILE, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  // Trip Management
  async createTrip(tripData) {
    return this.request(ENDPOINTS.CREATE_TRIP, {
      method: 'POST',
      body: JSON.stringify(tripData),
    });
  }

  async getTrips() {
    return this.request(ENDPOINTS.GET_TRIPS);
  }

  async joinTrip(tripId) {
    return this.request(`${ENDPOINTS.JOIN_TRIP}/${tripId}/join`, {
      method: 'PUT',
    });
  }

  // Matching
  async findMatches(searchParams) {
    const queryString = new URLSearchParams(searchParams).toString();
    return this.request(`${ENDPOINTS.FIND_MATCHES}?${queryString}`);
  }

  // Chat
  async getChat(tripId) {
    return this.request(`${ENDPOINTS.GET_CHAT}/${tripId}`);
  }

  async sendMessage(tripId, messageData) {
    return this.request(`${ENDPOINTS.SEND_MESSAGE}/${tripId}/message`, {
      method: 'POST',
      body: JSON.stringify(messageData),
    });
  }

  // SOS
  async triggerSOS(sosData) {
    return this.request(ENDPOINTS.TRIGGER_SOS, {
      method: 'POST',
      body: JSON.stringify(sosData),
    });
  }

  // Health Check
  async healthCheck() {
    return this.request('/health');
  }
}

export default new ApiService();