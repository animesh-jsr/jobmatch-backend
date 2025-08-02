require('dotenv').config(); // Load .env variables
const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth.routes'); // Import routes

const app = express();

// Middleware
app.use(express.json());

// Use routes
app.use('/api/auth', authRoutes); // This line activates the auth routes

// DB connection
const MONGO_URI = process.env.MONGO_URI;
console.log('MONGO_URI from .env:', MONGO_URI);

mongoose.connect(MONGO_URI)
  
  

  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
