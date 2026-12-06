const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/goldenkey_db';
  try {
    mongoose.set('strictQuery', false);
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000 // Quick timeout to fallback if daemon is offline
    });
    isConnected = true;
    console.log(`[MongoDB] Connected successfully to host: ${conn.connection.host}`);
    return true;
  } catch (error) {
    isConnected = false;
    console.warn(`[MongoDB Warning] Could not connect to MongoDB daemon at ${uri}.`);
    console.warn(`[Resilience Mode] Activating automatic local in-memory/JSON storage fallback.`);
    console.warn(`[Note] When MongoDB is started (mongod), the app will persist directly to MongoDB.`);
    return false;
  }
};

const getDbStatus = () => ({
  connected: isConnected,
  mode: isConnected ? 'MongoDB (Live Database)' : 'Local File/Memory Fallback (Demo Mode)'
});

module.exports = { connectDB, getDbStatus };
