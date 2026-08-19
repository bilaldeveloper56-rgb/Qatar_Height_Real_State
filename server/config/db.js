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
      
      // Auto-seed default admin account into MongoDB if missing
      try {
        const Admin = require('../models/Admin');
        const adminEmail = (process.env.ADMIN_EMAIL || 'admin@zamungkor.demo').toLowerCase().trim();
        const adminPassword = process.env.ADMIN_PASSWORD || 'ZamunGKor2026!';
        const existing = await Admin.findOne({ email: adminEmail });
        if (!existing) {
          console.log(`[Auto-Seed] Initializing default admin '${adminEmail}' in MongoDB...`);
          await Admin.create({
            name: 'ZamunG Kor Admin Demo',
            email: adminEmail,
            password: adminPassword,
            role: 'superadmin',
            isDemo: true
          });
          console.log(`[Auto-Seed] Default admin initialized successfully.`);
        }
      } catch (seedErr) {
        console.warn(`[Auto-Seed Notice]: ${seedErr.message}`);
      }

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
