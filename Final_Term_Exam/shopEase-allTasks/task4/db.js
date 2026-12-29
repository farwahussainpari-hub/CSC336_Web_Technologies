const mongoose = require('mongoose');

// Used by both app.js and seed.js
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('Could not connect to MongoDB. Check that MongoDB is running and MONGO_URI in .env is correct.');
    console.error('Reason:', err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
