const mongoose = require('mongoose');

let isConnected = false;
let databaseMode = process.env.DATABASE_MODE || 'demo';

const connectDB = async () => {
  if (databaseMode === 'mongodb') {
    try {
      const conn = await mongoose.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000
      });
      isConnected = true;
      console.log(`[DATABASE_MODE: MONGODB] Connected to MongoDB: ${conn.connection.host}`);
      return true;
    } catch (error) {
      isConnected = false;
      console.error(`[DATABASE_MODE: MONGODB ERROR] Failed to connect to MongoDB.`);
      console.error(error.message);
      throw new Error(`MongoDB connection failed under DATABASE_MODE=mongodb: ${error.message}`);
    }
  } else {
    isConnected = true;
    console.log(`[DATABASE_MODE: DEMO] Explicit demo store active. All records tagged with isDemo: true.`);
    return true;
  }
};

const getDatabaseStatus = () => {
  return {
    mode: databaseMode,
    connected: isConnected,
    isDemo: databaseMode === 'demo',
    timestamp: new Date().toISOString()
  };
};

module.exports = {
  connectDB,
  getDatabaseStatus
};
