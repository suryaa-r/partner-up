const mongoose = require('mongoose');

async function connectMongoDB() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/partner-up', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('✅ MongoDB connected successfully');
        process.exit(0);
    } catch (error) {
        console.log('❌ MongoDB connection failed:', error.message);
        console.log('💡 Install MongoDB: https://www.mongodb.com/try/download/community');
        process.exit(1);
    }
}

connectMongoDB();