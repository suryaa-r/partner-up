#!/usr/bin/env node

/**
 * Partner Up Deployment Setup Script
 * Helps configure the app for different deployment environments
 */

const fs = require('fs');
const path = require('path');

const ENVIRONMENTS = {
  development: {
    backend: 'http://localhost:8080',
    frontend: 'http://localhost:3000',
    api: 'http://localhost:8080/api'
  },
  staging: {
    backend: 'https://staging-api.partner-up.com',
    frontend: 'https://staging.partner-up.com',
    api: 'https://staging-api.partner-up.com/api'
  },
  production: {
    backend: 'https://api.partner-up.com',
    frontend: 'https://partner-up.com',
    api: 'https://api.partner-up.com/api'
  }
};

function updateMobileConfig(environment) {
  const configPath = path.join(__dirname, 'partner-up-mobile', 'config.js');
  const urls = ENVIRONMENTS[environment];
  
  const configContent = `// Partner Up Mobile App Configuration
// Auto-generated for ${environment} environment

const CONFIG = {
  DEV: {
    API_BASE_URL: '${ENVIRONMENTS.development.api}',
    SOCKET_URL: '${ENVIRONMENTS.development.backend}',
    WEB_APP_URL: '${ENVIRONMENTS.development.frontend}'
  },
  
  PROD: {
    API_BASE_URL: '${urls.api}',
    SOCKET_URL: '${urls.backend}',
    WEB_APP_URL: '${urls.frontend}'
  },
  
  STAGING: {
    API_BASE_URL: '${ENVIRONMENTS.staging.api}',
    SOCKET_URL: '${ENVIRONMENTS.staging.backend}',
    WEB_APP_URL: '${ENVIRONMENTS.staging.frontend}'
  }
};

const getEnvironment = () => {
  if (__DEV__) {
    return 'DEV';
  }
  return '${environment.toUpperCase()}';
};

const currentEnv = getEnvironment();
export const API_CONFIG = CONFIG[currentEnv];

export const ENDPOINTS = {
  REGISTER: '/auth/register',
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh',
  PROFILE: '/users/profile',
  UPDATE_PROFILE: '/users/profile',
  KYC_UPLOAD: '/users/kyc',
  EMERGENCY_CONTACTS: '/users/emergency-contacts',
  CREATE_TRIP: '/trips',
  GET_TRIPS: '/trips',
  GET_TRIP: '/trips',
  JOIN_TRIP: '/trips',
  CANCEL_TRIP: '/trips',
  COMPLETE_TRIP: '/trips',
  FIND_MATCHES: '/matches',
  GET_MATCH_DETAILS: '/matches',
  GET_CHAT: '/chat',
  SEND_MESSAGE: '/chat',
  UPLOAD_FILE: '/upload',
  TRIGGER_SOS: '/sos/alert',
  GET_SOS_CONTACTS: '/sos/contacts',
  UPDATE_LOCATION: '/sos/location',
  CREATE_PAYMENT: '/payments/create',
  VERIFY_PAYMENT: '/payments/verify',
  SPLIT_COST: '/payments/split',
  SEND_OTP: '/otp/send',
  VERIFY_OTP: '/otp/verify'
};

export const APP_CONSTANTS = {
  FREE_TRIP_LIMIT: 3,
  MAX_WAIT_TIME: 30,
  SOS_TIMEOUT: 30000,
  LOCATION_UPDATE_INTERVAL: 10000,
  CHAT_MESSAGE_LIMIT: 1000,
  MAX_FILE_SIZE: 5 * 1024 * 1024,
  SUPPORTED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/jpg'],
  DEFAULT_SEARCH_RADIUS: 5000,
};

export const MAP_CONFIG = {
  DEFAULT_REGION: {
    latitude: 28.6139,
    longitude: 77.2090,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  },
  MARKER_COLORS: {
    PICKUP: '#007bff',
    DESTINATION: '#28a745',
    MEETING_POINT: '#ffc107',
    USER_LOCATION: '#dc3545'
  }
};

export default API_CONFIG;
`;

  fs.writeFileSync(configPath, configContent);
  console.log(`✅ Updated mobile config for ${environment}`);
}

function updateFrontendConfig(environment) {
  const frontendPath = path.join(__dirname, 'test-frontend.html');
  const urls = ENVIRONMENTS[environment];
  
  if (fs.existsSync(frontendPath)) {
    let content = fs.readFileSync(frontendPath, 'utf8');
    
    // Update the API URL configuration
    const apiUrlRegex = /const API_URL = getApiUrl\(\);/;
    const newApiConfig = `        const API_URL = '${urls.api}';`;
    
    content = content.replace(apiUrlRegex, newApiConfig);
    
    fs.writeFileSync(frontendPath, content);
    console.log(`✅ Updated frontend config for ${environment}`);
  }
}

function updateBackendEnv(environment) {
  const envPath = path.join(__dirname, 'partner-up-backend', '.env');
  const urls = ENVIRONMENTS[environment];
  
  const envContent = `PORT=8080
MONGODB_URI=mongodb://localhost:27017/partner-up
JWT_SECRET=partner-up-secret-key-2024-secure
RAZORPAY_KEY_ID=your-razorpay-key
RAZORPAY_KEY_SECRET=your-razorpay-secret
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-email-password
NODE_ENV=${environment}
FRONTEND_URL=${urls.frontend}
`;

  fs.writeFileSync(envPath, envContent);
  console.log(`✅ Updated backend .env for ${environment}`);
}

function generateDeploymentInstructions(environment) {
  const instructions = `
🚀 Partner Up Deployment Instructions for ${environment.toUpperCase()}

📋 Pre-deployment Checklist:
${environment === 'production' ? '✅' : '⚠️'} MongoDB Atlas cluster configured
${environment === 'production' ? '✅' : '⚠️'} Domain names purchased and configured
${environment === 'production' ? '✅' : '⚠️'} SSL certificates set up
${environment === 'production' ? '✅' : '⚠️'} Payment gateway configured
${environment === 'production' ? '✅' : '⚠️'} Email service configured

🔧 Backend Deployment:
1. Deploy to hosting platform (Heroku/Railway/Render)
2. Set environment variables:
   - MONGODB_URI: Your MongoDB connection string
   - JWT_SECRET: Strong secret key
   - NODE_ENV: ${environment}
   - FRONTEND_URL: ${ENVIRONMENTS[environment].frontend}

🌐 Frontend Deployment:
1. Deploy to static hosting (Netlify/Vercel/GitHub Pages)
2. Configure custom domain: ${ENVIRONMENTS[environment].frontend}
3. Set up redirects for SPA routing

📱 Mobile App:
1. Update config.js with production URLs
2. Build with: expo build:android / expo build:ios
3. Submit to app stores

🔗 URLs for ${environment}:
- Backend API: ${ENVIRONMENTS[environment].api}
- Frontend: ${ENVIRONMENTS[environment].frontend}
- Mobile WebView: ${ENVIRONMENTS[environment].frontend}

⚠️ Important Notes:
- Update CORS settings in backend for ${ENVIRONMENTS[environment].frontend}
- Test all API endpoints after deployment
- Monitor logs for any issues
- Set up health checks and monitoring
`;

  console.log(instructions);
  
  const instructionsPath = path.join(__dirname, `deployment-instructions-${environment}.md`);
  fs.writeFileSync(instructionsPath, instructions);
  console.log(`📝 Deployment instructions saved to deployment-instructions-${environment}.md`);
}

// Main execution
const environment = process.argv[2] || 'development';

if (!ENVIRONMENTS[environment]) {
  console.error('❌ Invalid environment. Use: development, staging, or production');
  process.exit(1);
}

console.log(`🔧 Setting up Partner Up for ${environment} environment...`);

try {
  updateMobileConfig(environment);
  updateFrontendConfig(environment);
  updateBackendEnv(environment);
  generateDeploymentInstructions(environment);
  
  console.log(`\n✅ Partner Up configured for ${environment} environment!`);
  console.log(`\n🚀 Next steps:`);
  console.log(`1. Review the generated deployment instructions`);
  console.log(`2. Set up your hosting platforms`);
  console.log(`3. Configure environment variables`);
  console.log(`4. Deploy and test!`);
  
} catch (error) {
  console.error('❌ Setup failed:', error.message);
  process.exit(1);
}