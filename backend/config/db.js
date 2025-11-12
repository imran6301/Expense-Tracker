// Add this to your config/db.js temporarily
const mongoose = require('mongoose');
const dns = require('dns');

const connectDB = async () => {
  try {
    // Test DNS resolution first
    console.log('Testing DNS resolution...');
    dns.resolve4('expensetracker.xfnblog.mongodb.net', (err, addresses) => {
      if (err) {
        console.error('DNS Resolution failed:', err.message);
      } else {
        console.log('DNS resolved successfully:', addresses);
      }
    });

    console.log('Connecting to MongoDB...');
    
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 30000, // 30 seconds
      socketTimeoutMS: 45000,
    });
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    console.error('Error name:', error.name);
    console.error('Full error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;