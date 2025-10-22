# Partner Up - Hosted Deployment Guide

## Backend Deployment (Render.com)

### 1. Deploy to Render
1. Push code to GitHub repository
2. Connect GitHub repo to Render.com
3. Use `render.yaml` configuration
4. Set environment variables in Render dashboard

### 2. MongoDB Atlas Setup
- Database: `partner-up`
- Connection String: `mongodb+srv://partnerup:partnerup123@cluster0.mongodb.net/partner-up`
- Ensure IP whitelist includes `0.0.0.0/0` for Render

### 3. Backend URL
- Production: `https://partner-up-backend.onrender.com`
- Health Check: `https://partner-up-backend.onrender.com/api/health`

## Frontend Deployment (Vercel)

### 1. Deploy Web App
1. Push frontend files to GitHub
2. Connect to Vercel
3. Deploy from root directory
4. URL: `https://partner-up-app.vercel.app`

## Mobile App (React Native)

### 1. Configuration Updated
- API URL: `https://partner-up-backend.onrender.com/api`
- Socket URL: `https://partner-up-backend.onrender.com`
- Web App URL: `https://partner-up-app.vercel.app`

### 2. Build Commands
```bash
cd partner-up-mobile
npm install
npx expo start
```

## URLs Summary

| Service | URL |
|---------|-----|
| Backend API | https://partner-up-backend.onrender.com/api |
| Web App | https://partner-up-app.vercel.app |
| Mobile App | Uses WebView to load web app |
| Database | MongoDB Atlas (hosted) |

## Environment Variables

### Backend (.env.production)
```
PORT=8080
MONGODB_URI=mongodb+srv://partnerup:partnerup123@cluster0.mongodb.net/partner-up
JWT_SECRET=partner-up-secret-key-2024-secure-production
NODE_ENV=production
FRONTEND_URL=https://partner-up-app.vercel.app
```

### Frontend (config.js)
```javascript
API_URL: 'https://partner-up-backend.onrender.com/api'
```

### Mobile (config.js)
```javascript
API_BASE_URL: 'https://partner-up-backend.onrender.com/api'
SOCKET_URL: 'https://partner-up-backend.onrender.com'
WEB_APP_URL: 'https://partner-up-app.vercel.app'
```

## Testing
1. Test backend health: `curl https://partner-up-backend.onrender.com/api/health`
2. Test web app: Open `https://partner-up-app.vercel.app`
3. Test mobile: Run `npx expo start` and scan QR code