const express = require('express');
const router = express.Router();
const {
  getAllReports,
  getReportDetails,
  approveReport,
  rejectReport,
  markAsUnderReview,
  getDashboardStats,
  getAllFarmers
} = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// All admin routes are protected and admin-only
router.use(protect, adminOnly);

// Dashboard
router.get('/stats', getDashboardStats);

// Report management
router.get('/reports', getAllReports);
router.get('/report/:id', getReportDetails);
router.patch('/review/:id', markAsUnderReview);
router.patch('/approve/:id', approveReport);
router.patch('/reject/:id', rejectReport);

// Farmer management
router.get('/farmers', getAllFarmers);

module.exports = router;