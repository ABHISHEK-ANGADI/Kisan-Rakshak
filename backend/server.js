const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

// Import routes
const authRoutes = require('./routes/authRoutes');
const farmerRoutes = require('./routes/farmerRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Import middleware
const errorHandler = require('./middleware/errorMiddleware');

// Import database connection
const connectDB = require('./config/db');

// Initialize express
const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/farmer', farmerRoutes);
app.use('/api/admin', adminRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Krishi Rakshak API is running',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      farmer: '/api/farmer',
      admin: '/api/admin'
    },
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Handle 404
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error Handler (should be last)
app.use(errorHandler);

// ✅ FIXED: Start server ONLY after database connects
const startServer = async () => {
  try {
    // Wait for database connection first
    await connectDB();
    
    // Then start server
    const PORT = process.env.PORT || 5000;
    const server = app.listen(PORT, () => {
      console.log(`
  ╔══════════════════════════════════════════════╗
  ║     🚀 Krishi Rakshak Backend Server        ║
  ╠══════════════════════════════════════════════╣
  ║  Port: ${PORT}                                    
  ║  Mode: ${process.env.NODE_ENV || 'development'}                              
  ║  Database: ✅ Connected
  ║  URL: http://localhost:${PORT}                     
  ╚══════════════════════════════════════════════╝
      `);
    });

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (err, promise) => {
      console.log(`❌ Error: ${err.message}`);
      server.close(() => process.exit(1));
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();

module.exports = app;