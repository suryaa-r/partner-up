const criticalEnvVars = ['JWT_SECRET'];
const optionalEnvVars = ['MONGODB_URI', 'RAZORPAY_KEY_ID', 'RAZORPAY_KEY_SECRET', 'EMAIL_USER', 'EMAIL_PASS'];

const validateEnvironment = () => {
  const missingCritical = criticalEnvVars.filter(envVar => !process.env[envVar]);
  const missingOptional = optionalEnvVars.filter(envVar => !process.env[envVar]);
  
  if (missingCritical.length > 0) {
    console.error('❌ Missing critical environment variables:');
    missingCritical.forEach(envVar => console.error(`  - ${envVar}`));
    console.error('\nApp cannot start without these variables.');
    process.exit(1);
  }
  
  if (missingOptional.length > 0) {
    console.warn('⚠️  Missing optional environment variables:');
    missingOptional.forEach(envVar => console.warn(`  - ${envVar}`));
    console.warn('\nApp will use fallback/mock mode for these services.');
  }
  
  console.log('✅ Environment validation complete');
};

const hasService = (service) => {
  const serviceVars = {
    mongodb: ['MONGODB_URI'],
    payments: ['RAZORPAY_KEY_ID', 'RAZORPAY_KEY_SECRET'],
    email: ['EMAIL_USER', 'EMAIL_PASS']
  };
  return serviceVars[service]?.every(envVar => process.env[envVar]) || false;
};

module.exports = { validateEnvironment, hasService };