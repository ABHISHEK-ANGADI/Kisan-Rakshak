const express = require('express');
const router = express.Router();
const {
  submitReport,
  getMyReports,
  getReportById,
  getProfile
} = require('../controllers/farmerController');
const { protect, farmerOnly } = require('../middleware/authMiddleware');
const { upload, handleMulterError } = require('../middleware/uploadMiddleware');

// All farmer routes are protected and farmer-only
router.use(protect, farmerOnly);

// Report routes
router.post(
  '/report',
  upload.single('image'),
  handleMulterError,
  submitReport
);
router.get('/my-reports', getMyReports);
router.get('/report/:id', getReportById);

// Profile route
router.get('/profile', getProfile);

module.exports = router;