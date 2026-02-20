const express = require('express');
const router = express.Router();
const {
  registerFarmer,
  loginFarmer,
  loginAdmin,
  getMe
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/register-farmer', registerFarmer);
router.post('/login-farmer', loginFarmer);
router.post('/login-admin', loginAdmin);

// Protected routes
router.get('/me', protect, getMe);

module.exports = router;