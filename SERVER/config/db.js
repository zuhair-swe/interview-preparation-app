const mongoose = require("mongoose");

// Connect to MongoDB. If it fails, we only log it and return false,
// so the server keeps running and the error is easy to see in the logs.
// (Before, the server closed itself with process.exit(1), which made
// Render restart it again and again.)
const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.log("MONGO_URI is not set - running without a database");
    return false;
  }
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.log("MongoDB connection failed: " + error.message);
    return false;
  }
};

module.exports = connectDB;
