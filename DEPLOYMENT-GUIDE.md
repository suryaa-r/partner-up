# 🚀 Partner Up Deployment Guide

Complete guide to deploy Partner Up app with hosted backend and integrated React Native mobile app.

## 📋 Overview

Partner Up consists of:
- **Backend API** (Node.js + Express + MongoDB)
- **Frontend Web App** (HTML/CSS/JS)
- **Mobile App** (React Native with WebView)
- **Database** (MongoDB with sample data)

## 🛠️ Quick Setup

### 1. Configure Environment

```bash
# Run the setup script for your target environment
node deploy-setup.js production
# or
node deploy-setup.js staging
# or  
node deploy-setup.js development
```

### 2. Database Setup

```bash
# Start MongoDB and run the playground
cd mongodb-data
# Open partner-up-playground.mongodb.js in MongoDB Compass or VS Code
# Execute the playground to set up sample data
```

## 🌐 Backend Deployment Options

### Option A: Railway (Recommended)
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
cd partner-up-backend
railway init
railway up
```

### Option B: Heroku
```bash
# Install Heroku CLI
cd partner-up-backend
heroku create partner-up-backend
git push heroku main
```

### Option C: Render
1. Connect GitHub repository
2. Set build command: `npm install`
3. Set start command: `npm start`
4. Add environment variables

### Option D: Vercel
```bash
# Install Vercel CLI
npm install -g vercel
cd partner-up-backend
vercel --prod
```

## 🗄️ Database Hosting

### MongoDB Atlas (Recommended)
1. Create account at [MongoDB Atlas](https://cloud.mongodb.com)
2. Create new cluster (M0 free tier)
3. Get connection string
4. Update `MONGODB_URI` in environment variables
5. Import sample data using MongoDB Compass

### Alternative: MongoDB Cloud
- Use the provided `partner-up-playground.mongodb.js` to set up data

## 🌍 Frontend Deployment

### Option A: Netlify
1. Drag and drop project folder to Netlify
2. Set custom domain
3. Configure redirects for SPA

### Option B: Vercel
```bash
cd part\ upp
vercel --prod
```

### Option C: GitHub Pages
1. Push to GitHub repository
2. Enable GitHub Pages
3. Set source to main branch

## 📱 Mobile App Deployment

### React Native with Expo

```bash
cd partner-up-mobile

# Install Expo CLI
npm install -g @expo/cli

# Start development
expo start

# Build for production
expo build:android
expo build:ios
```

### Configuration Updates
The mobile app automatically uses the correct URLs based on environment:
- Development: `http://localhost:8080/api`
- Production: Your hosted backend URL

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=8080
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/partner-up
JWT_SECRET=your-super-secret-jwt-key
RAZORPAY_KEY_ID=your-razorpay-key
RAZORPAY_KEY_SECRET=your-razorpay-secret
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
FRONTEND_URL=https://your-frontend-domain.com
```

### Mobile App (config.js)
Automatically configured by `deploy-setup.js` script.

## 🔗 URL Configuration

After deployment, update these URLs:

### Production URLs
- Backend API: `https://your-backend-domain.com/api`
- Frontend: `https://your-frontend-domain.com`
- Mobile WebView: `https://your-frontend-domain.com`

### Update Locations
1. `partner-up-mobile/config.js` - Mobile app configuration
2. `test-frontend.html` - Frontend API calls
3. `partner-up-backend/.env` - Backend CORS settings

## 🧪 Testing Deployment

### Backend Health Check
```bash
curl https://your-backend-domain.com/api/health
```

### Frontend Test
1. Open `https://your-frontend-domain.com`
2. Try registration and login
3. Test trip creation

### Mobile App Test
1. Run `expo start` in mobile directory
2. Test on physical device
3. Verify API connectivity

## 📊 MongoDB Sample Data

The `partner-up-playground.mongodb.js` includes:
- 3 sample users (1 premium, 2 free)
- 3 sample trips (different statuses)
- 1 sample chat conversation
- Proper indexes for performance
- Analytics queries

### Key Collections:
- **users** - User profiles, KYC, preferences
- **trips** - Trip details, matching, safety
- **chats** - Messaging, location sharing

## 🛡️ Security Checklist

- [ ] Strong JWT secret in production
- [ ] HTTPS enabled for all domains
- [ ] CORS configured for frontend domain
- [ ] Rate limiting enabled
- [ ] Input validation on all endpoints
- [ ] File upload restrictions
- [ ] Environment variables secured

## 🔍 Monitoring & Logs

### Backend Monitoring
- Health check endpoint: `/api/health`
- Ready check endpoint: `/api/ready`
- Error logging with timestamps

### Database Monitoring
- Connection status in ready endpoint
- Query performance indexes
- Data analytics queries included

## 🚨 Troubleshooting

### Common Issues

**CORS Errors**
- Update `FRONTEND_URL` in backend .env
- Check CORS configuration in server.js

**Database Connection**
- Verify MongoDB URI format
- Check network access in MongoDB Atlas
- Ensure IP whitelist includes deployment server

**Mobile App Not Loading**
- Check WebView URL in App.js
- Verify backend health endpoint
- Test API connectivity

**Authentication Issues**
- Verify JWT secret consistency
- Check token expiration settings
- Test login endpoint directly

## 📞 Support

For deployment issues:
1. Check deployment logs
2. Test API endpoints individually
3. Verify environment variables
4. Check database connectivity

## 🎯 Production Checklist

- [ ] Backend deployed and accessible
- [ ] Database hosted with sample data
- [ ] Frontend deployed with custom domain
- [ ] Mobile app configured with production URLs
- [ ] SSL certificates installed
- [ ] Environment variables configured
- [ ] CORS settings updated
- [ ] Health checks passing
- [ ] Sample data imported
- [ ] Authentication working
- [ ] Trip creation/matching tested
- [ ] Chat functionality verified
- [ ] SOS features tested

---

**🚗 Partner Up - Where every journey is safer, cheaper, and more connected!**