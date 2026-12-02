const mongoose = require('mongoose');

let isConnectedToMongo = false;

const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/campusconnect';
  
  if (process.env.USE_MEMORY_DB === 'true') {
    console.log('ℹ️ [DB] Running in Built-in Persistence Mode (Memory/File DB)');
    return false;
  }

  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 2500, // Quick fallback if MongoDB is not running locally
    });
    isConnectedToMongo = true;
    console.log(`✅ [MongoDB] Connected successfully: ${conn.connection.host}`);
    return true;
  } catch (err) {
    console.warn(`⚠️ [MongoDB] Could not connect to MongoDB at ${mongoURI}`);
    console.log(`ℹ️ [DB] Switching automatically to CampusConnect Embedded Data Store.`);
    isConnectedToMongo = false;
    return false;
  }
};

const getMongoStatus = () => isConnectedToMongo;

module.exports = { connectDB, getMongoStatus };

