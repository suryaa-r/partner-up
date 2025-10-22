# Partner Up Backend

Backend API for the Partner Up travel companion app.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file with your configuration
3. Start MongoDB
4. Run the server:
```bash
npm run dev
```

## API Endpoints

- `/api/auth` - Authentication routes
- `/api/users` - User management
- `/api/trips` - Trip management
- `/api/matches` - Partner matching
- `/api/payments` - Payment processing
- `/api/sos` - Emergency alerts

## Features

- JWT authentication
- Real-time messaging with Socket.io
- Trip matching algorithm
- Emergency SOS system
- Payment integration ready
- Rate limiting and security middleware