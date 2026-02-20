const jwt = require('jsonwebtoken');
const Farmer = require('../models/Farmer');
const Admin = require('../models/Admin');

// Protect routes - verify token
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from token
      if (decoded.role === 'farmer') {
        req.user = await Farmer.findById(decoded.id).select('-password');
        req.userRole = 'farmer';
      } else if (decoded.role === 'admin') {
        req.user = await Admin.findById(decoded.id).select('-password');
        req.userRole = 'admin';
      }

      if (!req.user) {
        return res.status(401).json({ 
          success: false, 
          message: 'Not authorized - User not found' 
        });
      }

      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ 
        success: false, 
        message: 'Not authorized - Invalid token' 
      });
    }
  }

  if (!token) {
    return res.status(401).json({ 
      success: false, 
      message: 'Not authorized - No token' 
    });
  }
};

// Admin only middleware
const adminOnly = (req, res, next) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ 
      success: false, 
      message: 'Access denied - Admin only' 
    });
  }
  next();
};

// Farmer only middleware
const farmerOnly = (req, res, next) => {
  if (req.userRole !== 'farmer') {
    return res.status(403).json({ 
      success: false, 
      message: 'Access denied - Farmers only' 
    });
  }
  next();
};

module.exports = { protect, adminOnly, farmerOnly };