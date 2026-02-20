const Farmer = require('../models/Farmer');
const Admin = require('../models/Admin');
const { generateToken } = require('../config/jwt');

// @desc    Register farmer
// @route   POST /api/auth/register-farmer
// @access  Public
const registerFarmer = async (req, res) => {
  try {
    const { name, mobile, password, village, taluk, district, aadhaarNumber } = req.body;

    // Check if farmer exists
    const farmerExists = await Farmer.findOne({ mobile });
    if (farmerExists) {
      return res.status(400).json({
        success: false,
        message: 'Farmer already exists with this mobile number'
      });
    }

    // Create farmer
    const farmer = await Farmer.create({
      name,
      mobile,
      password,
      village,
      taluk,
      district,
      aadhaarNumber
    });

    if (farmer) {
      res.status(201).json({
        success: true,
        data: {
          _id: farmer._id,
          name: farmer.name,
          mobile: farmer.mobile,
          village: farmer.village,
          taluk: farmer.taluk,
          district: farmer.district,
          token: generateToken(farmer._id, 'farmer')
        }
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Invalid farmer data'
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Login farmer
// @route   POST /api/auth/login-farmer
// @access  Public
const loginFarmer = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    // Check for farmer
    const farmer = await Farmer.findOne({ mobile });

    if (farmer && (await farmer.matchPassword(password))) {
      res.json({
        success: true,
        data: {
          _id: farmer._id,
          name: farmer.name,
          mobile: farmer.mobile,
          village: farmer.village,
          taluk: farmer.taluk,
          district: farmer.district,
          token: generateToken(farmer._id, 'farmer')
        }
      });
    } else {
      res.status(401).json({
        success: false,
        message: 'Invalid mobile number or password'
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Login admin
// @route   POST /api/auth/login-admin
// @access  Public
const loginAdmin = async (req, res) => {
  try {
    const { officerId, password } = req.body;

    // Check for admin
    const admin = await Admin.findOne({ officerId });

    if (admin && (await admin.matchPassword(password))) {
      // Update last login
      admin.lastLogin = Date.now();
      await admin.save();

      res.json({
        success: true,
        data: {
          _id: admin._id,
          name: admin.name,
          officerId: admin.officerId,
          role: admin.role,
          department: admin.department,
          token: generateToken(admin._id, 'admin')
        }
      });
    } else {
      res.status(401).json({
        success: false,
        message: 'Invalid officer ID or password'
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        user: req.user,
        role: req.userRole
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  registerFarmer,
  loginFarmer,
  loginAdmin,
  getMe
};