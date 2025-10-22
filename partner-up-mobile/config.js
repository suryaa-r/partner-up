// Partner Up Mobile App Configuration
// Auto-generated for development environment

const CONFIG = {
  DEV: {
    API_BASE_URL: 'https://partner-up-api.herokuapp.com/api',
    SOCKET_URL: 'https://partner-up-api.herokuapp.com',
    WEB_APP_URL: 'https://partner-up-app.vercel.app'
  },
  
  PROD: {
    API_BASE_URL: 'https://partner-up-api.herokuapp.com/api',
    SOCKET_URL: 'https://partner-up-api.herokuapp.com',
    WEB_APP_URL: 'https://partner-up-app.vercel.app'
  },
  
  STAGING: {
    API_BASE_URL: 'https://staging-api.partner-up.com/api',
    SOCKET_URL: 'https://staging-api.partner-up.com',
    WEB_APP_URL: 'https://staging.partner-up.com'
  }
};

const getEnvironment = () => {
  if (__DEV__) {
    return 'DEV';
  }
  return 'DEVELOPMENT';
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
