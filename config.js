// Partner Up - API Configuration
// Change this URL to your hosted backend API
const CONFIG = {
    API_URL: 'http://localhost:8080/api',
    // Hosted backend:
    // API_URL: 'https://partner-up-api.herokuapp.com/api',
    
    // Other configuration options
    APP_NAME: 'Partner Up',
    VERSION: '1.0.0',
    
    // Features
    FEATURES: {
        KYC_REQUIRED: true,
        OTP_VERIFICATION: true,
        REAL_TIME_CHAT: true,
        SOS_ALERTS: true
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}