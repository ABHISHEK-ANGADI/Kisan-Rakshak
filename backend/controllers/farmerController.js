const Report = require('../models/Report');
const Farmer = require('../models/Farmer');
const imagekit = require('../config/imagekit');
const { getWeatherData, getMockWeatherData } = require('../utils/weatherApi');

// @desc    Submit new damage report
// @route   POST /api/farmer/report
// @access  Private (Farmer only)
const submitReport = async (req, res) => {
  try {
    console.log('📥 Starting report submission...');
    
    const {
      cropType,
      damageReason,
      affectedArea,
      description,
      surveyNumber,
      location
    } = req.body;

    console.log('📦 Received data:', {
      cropType,
      damageReason,
      affectedArea,
      surveyNumber,
      location: location ? 'Present' : 'Missing'
    });

    // Check if file was uploaded
    if (!req.file) {
      console.log('❌ No file uploaded');
      return res.status(400).json({
        success: false,
        message: 'Please upload an image of the damaged crop'
      });
    }

    console.log('📸 File received:', {
      filename: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype
    });

    // Check if user exists
    if (!req.user || !req.user._id) {
      console.log('❌ No user found in request');
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
    }

    // Get farmer details
    console.log('🔍 Looking for farmer with ID:', req.user._id);
    const farmer = await Farmer.findById(req.user._id);
    
    if (!farmer) {
      console.log('❌ Farmer not found');
      return res.status(404).json({
        success: false,
        message: 'Farmer not found'
      });
    }

    console.log('✅ Farmer found:', farmer.name, farmer.mobile);

    // Parse location if it's a string
    let parsedLocation = { lat: 0, lng: 0 };
    if (location) {
      try {
        parsedLocation = typeof location === 'string' ? JSON.parse(location) : location;
        console.log('📍 Location parsed:', parsedLocation);
      } catch (e) {
        console.log('⚠️ Invalid location format, using default');
        parsedLocation = { lat: 0, lng: 0 };
      }
    }

    // Upload image to ImageKit
    console.log('📤 Uploading to ImageKit...');
    let uploadedImage;
    try {
      uploadedImage = await imagekit.upload({
        file: req.file.buffer,
        fileName: `damage_${Date.now()}_${farmer._id}.jpg`,
        folder: '/krishi-rakshak/reports',
        tags: [farmer._id.toString(), damageReason || 'unknown']
      });
      console.log('✅ ImageKit upload successful:', uploadedImage.url);
    } catch (uploadError) {
      console.error('❌ ImageKit upload error:', uploadError);
      return res.status(500).json({
        success: false,
        message: 'Failed to upload image. Please try again.'
      });
    }

    // Get weather verification (optional)
    let weatherVerified = false;
    let weatherData = null;

    if (parsedLocation.lat && parsedLocation.lng) {
      try {
        console.log('🌤️ Getting weather data...');
        if (process.env.OPENWEATHER_API_KEY && process.env.OPENWEATHER_API_KEY !== 'your_openweather_api_key_here') {
          weatherData = await getWeatherData(parsedLocation.lat, parsedLocation.lng);
        } else {
          weatherData = getMockWeatherData(damageReason || 'Unknown');
        }
        weatherVerified = weatherData ? weatherData.verified : false;
        console.log('✅ Weather data received');
      } catch (weatherError) {
        console.error('⚠️ Weather check error:', weatherError.message);
        // Continue without weather verification
      }
    }

    // Create report
    console.log('💾 Creating report in database...');
    
    const reportData = {
      farmerId: farmer._id,
      farmerName: farmer.name,
      mobile: farmer.mobile,
      surveyNumber: surveyNumber || 'Not provided',
      cropType: cropType || 'Other',
      damageReason: damageReason || 'Other',
      affectedArea: parseFloat(affectedArea) || 0.1,
      description: description || '',
      location: parsedLocation,
      imageUrl: uploadedImage.url,
      imageKitFileId: uploadedImage.fileId,
      weatherVerified,
      weatherData,
      status: 'Pending'
    };

    console.log('📊 Report data:', reportData);

    const report = await Report.create(reportData);

    console.log('✅ Report created successfully with ID:', report._id);

    res.status(201).json({
      success: true,
      message: 'Report submitted successfully',
      data: {
        reportId: report._id,
        status: report.status,
        imageUrl: report.imageUrl,
        weatherVerified: report.weatherVerified
      }
    });

  } catch (error) {
    console.error('❌ Fatal error in submitReport:', error);
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    
    // Check for validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: messages
      });
    }
    
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to submit report'
    });
  }
};

// @desc    Get all reports of a farmer
// @route   GET /api/farmer/my-reports
// @access  Private (Farmer only)
const getMyReports = async (req, res) => {
  try {
    console.log('📋 Fetching reports for farmer:', req.user._id);
    
    const reports = await Report.find({ farmerId: req.user._id })
      .sort({ createdAt: -1 })
      .select('-weatherData -imageKitFileId');

    // Add summary stats
    const stats = {
      total: reports.length,
      pending: reports.filter(r => r.status === 'Pending').length,
      approved: reports.filter(r => r.status === 'Approved').length,
      rejected: reports.filter(r => r.status === 'Rejected').length,
      totalCompensation: reports.reduce((sum, r) => sum + (r.totalCompensation || 0), 0)
    };

    console.log('✅ Found', reports.length, 'reports');

    res.json({
      success: true,
      data: {
        reports,
        stats
      }
    });
  } catch (error) {
    console.error('❌ Error in getMyReports:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single report by ID
// @route   GET /api/farmer/report/:id
// @access  Private (Farmer only)
const getReportById = async (req, res) => {
  try {
    console.log('🔍 Fetching report:', req.params.id, 'for farmer:', req.user._id);
    
    const report = await Report.findOne({
      _id: req.params.id,
      farmerId: req.user._id
    });

    if (!report) {
      console.log('❌ Report not found');
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    console.log('✅ Report found');
    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    console.error('❌ Error in getReportById:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get farmer profile
// @route   GET /api/farmer/profile
// @access  Private (Farmer only)
const getProfile = async (req, res) => {
  try {
    console.log('👤 Fetching profile for farmer:', req.user._id);
    
    const farmer = await Farmer.findById(req.user._id).select('-password');
    
    if (!farmer) {
      console.log('❌ Farmer not found');
      return res.status(404).json({
        success: false,
        message: 'Farmer not found'
      });
    }
    
    // Get report count
    const reportCount = await Report.countDocuments({ farmerId: farmer._id });
    
    // Get total compensation
    const reports = await Report.find({ 
      farmerId: farmer._id,
      status: 'Approved'
    });
    
    const totalCompensation = reports.reduce((sum, r) => sum + (r.totalCompensation || 0), 0);

    console.log('✅ Profile fetched successfully');

    res.json({
      success: true,
      data: {
        ...farmer.toObject(),
        reportCount,
        totalCompensation
      }
    });
  } catch (error) {
    console.error('❌ Error in getProfile:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  submitReport,
  getMyReports,
  getReportById,
  getProfile
};