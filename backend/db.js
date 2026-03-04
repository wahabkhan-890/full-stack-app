// db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    process.exit(1); // Exit process if DB connection fails
  }
};

module.exports = connectDB;
/*
const mongoose = require("mongoose");

const MONGODB_URL = process.env.MONGODB_URL;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGODB_URL, {
    });
    console.log("MongoDB connected:", conn.connection.host);
    return conn;
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
};

module.exports = { connectDB };
*/
