# ⭐ Partner Up - Smart Ride Partner & Travel Companion App

<div align="center">
  <h2>🚗 PARTNER UP 🚗</h2>
  <p><strong>⚡ Smart • Safe • Social ⚡</strong></p>
  <p><em>Where every journey is safer, cheaper, and more connected</em></p>
</div>

Partner Up is a comprehensive mobile and web application that helps people traveling to the same destination find and connect with others nearby so they can share rides, split travel costs, and journey safely together.

## 🎯 Core Concept

**Smart Matchmaking + Safety First + Cost Sharing**

- Users enter their pickup and destination
- The app finds other travelers going the same way  
- Suggests neutral meeting points convenient for both
- Travelers connect, chat, and travel together while sharing costs
- Built-in safety tools ensure trust and security

## ▶️ Why Partner Up?

- **💰 Reduces Travel Costs** - Split ride fares with companions
- **🛡️ Improves Safety** - KYC verified users only
- **🤝 Builds Connections** - Social travel companionship
- **🌱 Environmental Impact** - Fewer empty seats, less carbon footprint

## ⚙️ Key Features

### 🔐 Safety & Trust
- **KYC Verification** - Secure onboarding with ID checks
- **Trust Score System** - Community-driven safety ratings
- **SOS Emergency Tools** - Panic button, live tracking, emergency contacts
- **Real-time Location Sharing** - Track your travel companion

### 🎯 Smart Matching
- **Route-based Matching** - Find travelers on similar routes
- **Neutral Meeting Points** - AI-suggested fair meetup locations
- **Preference Filters** - Gender, transport mode, smoking, music preferences
- **Auto-matching** - Instant connections for regular commuters

### 💬 Communication
- **In-app Chat** - Secure messaging between matched travelers
- **Location Sharing** - Share meeting points and live location
- **Trip Coordination** - Plan and coordinate your journey

### 💳 Subscription Model
- **Free Tier** - 3 trips to try the service
- **Premium Membership** - Unlimited trips + advanced features

## 🏗️ Technical Architecture

<div align="center">
  <h3>🚗 PARTNER UP</h3>
</div>

### Backend (Node.js + Express + MongoDB)
- **User Management** - Registration, authentication, KYC verification
- **Trip Management** - Create, match, track trips
- **Real-time Features** - Socket.io for live chat and location updates
- **Safety Features** - SOS alerts, emergency contact system
- **Payment Integration** - Cost splitting and subscription management

### Frontend (Web + Mobile Ready)
- **Responsive Design** - Works on desktop and mobile browsers
- **Real-time Updates** - Live trip matching and chat
- **Interactive Maps** - Location selection and meeting point suggestions
- **Safety Dashboard** - Emergency features and trip tracking

### Key Models
- **User** - Profile, KYC status, preferences, ratings, subscription
- **Trip** - Route details, timing, cost, matching preferences, safety features
- **Chat** - Secure messaging with location sharing and emergency modes

## 🚀 Getting Started

### Prerequisites
- Node.js 14+
- MongoDB
- Modern web browser

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd "part upp"
```

2. **Install backend dependencies**
```bash
cd partner-up-backend
npm install
```

3. **Set up environment variables**
```bash
# Create .env file in partner-up-backend/
MONGODB_URI=mongodb://localhost:27017/partnerup
JWT_SECRET=your-secret-key
PORT=5000
```

4. **Start the backend server**
```bash
npm run dev
```

5. **Open the frontend**
```bash
# In the root directory
# Open test-frontend.html in your browser
```

## 🎮 Usage

### For New Users
1. **Register** - Create account with phone verification
2. **Complete KYC** - Upload ID for safety verification  
3. **Create Trip** - Enter pickup, destination, and preferences
4. **Get Matched** - Find compatible travel companions
5. **Meet & Travel** - Use neutral meeting points and travel safely

### For Regular Users
- **Quick Match** - Enable auto-matching for regular routes
- **Premium Features** - Unlimited trips and advanced safety tools
- **Build Reputation** - Earn ratings and increase trust score

## 🛡️ Safety Features

- **Verified Users Only** - KYC mandatory for all travelers
- **Emergency SOS** - One-tap emergency alerts
- **Live Tracking** - Real-time location sharing during trips
- **Community Ratings** - Peer-reviewed safety scores
- **Emergency Contacts** - Auto-notify trusted contacts
- **Secure Chat** - Auto-delete messages for privacy

## 💡 Core Value Proposition

<div align="center">
  <h3>🚗 PARTNER UP 🚗</h3>
  <p><strong>⚡ Travel Together ⚡</strong></p>
</div>

**Partner Up empowers safe, cost-effective, and social travel.**

It's not just a ride-sharing app — it's a trust network for travelers, combining technology, safety, and human connection into one seamless experience.

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - User login

### User Management  
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/kyc` - Submit KYC documents

### Trip Management
- `POST /api/trips` - Create new trip
- `GET /api/trips/matches` - Find matching trips
- `PUT /api/trips/:id/join` - Join a trip

### Safety & Communication
- `POST /api/sos/alert` - Trigger emergency alert
- `GET /api/chat/:tripId` - Get trip chat
- `POST /api/chat/:tripId/message` - Send message

## 🤝 Contributing

We welcome contributions! Please read our contributing guidelines and submit pull requests for any improvements.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

---

<div align="center">
  <h3>🚗 PARTNER UP 🚗</h3>
  <p><strong>Where every journey is safer, cheaper, and more connected!</strong></p>
  <p><em>🛡️ Safe • ⭐ Smart • 🤝 Social • 🌱 Sustainable</em></p>
</div>