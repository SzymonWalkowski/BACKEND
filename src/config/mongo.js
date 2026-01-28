const mongoose = require('mongoose');

const connectMongo = async () => {
    try {
        // Upewnij się, że w .env masz MONGO_URI=mongodb://localhost:27017/walsify_logs
        await mongoose.connect(process.env.MONGO_URI);
        console.log('🍃 MongoDB Connected: Activity Logging Ready');
    } catch (err) {
        console.error('❌ MongoDB Connection Error:', err.message);
    }
};

module.exports = connectMongo;