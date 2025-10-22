
🚀 Partner Up Deployment Instructions for DEVELOPMENT

📋 Pre-deployment Checklist:
⚠️ MongoDB Atlas cluster configured
⚠️ Domain names purchased and configured
⚠️ SSL certificates set up
⚠️ Payment gateway configured
⚠️ Email service configured

🔧 Backend Deployment:
1. Deploy to hosting platform (Heroku/Railway/Render)
2. Set environment variables:
   - MONGODB_URI: Your MongoDB connection string
   - JWT_SECRET: Strong secret key
   - NODE_ENV: development
   - FRONTEND_URL: http://localhost:3000

🌐 Frontend Deployment:
1. Deploy to static hosting (Netlify/Vercel/GitHub Pages)
2. Configure custom domain: http://localhost:3000
3. Set up redirects for SPA routing

📱 Mobile App:
1. Update config.js with production URLs
2. Build with: expo build:android / expo build:ios
3. Submit to app stores

🔗 URLs for development:
- Backend API: http://localhost:8080/api
- Frontend: http://localhost:3000
- Mobile WebView: http://localhost:3000

⚠️ Important Notes:
- Update CORS settings in backend for http://localhost:3000
- Test all API endpoints after deployment
- Monitor logs for any issues
- Set up health checks and monitoring
