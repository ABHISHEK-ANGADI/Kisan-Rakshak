const Report = require('../models/Report');
const Farmer = require('../models/Farmer');
const Admin = require('../models/Admin');

// @desc    Get all reports (with filters)
// @route   GET /api/admin/reports
// @access  Private (Admin only)
const getAllReports = async (req, res) => {
  try {
    const { status, startDate, endDate, village, cropType, priority } = req.query;
    
    // Build filter object
    let filter = {};
    
    if (status) filter.status = status;
    if (cropType) filter.cropType = cropType;
    if (priority) filter.priority = priority;
    
    // Date range filter
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }
    
    // Village filter - need to join with farmers
    if (village) {
      const farmers = await Farmer.find({ village: new RegExp(village, 'i') }).distinct('_id');
      filter.farmerId = { $in: farmers };
    }

    // Get reports with pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const reports = await Report.find(filter)
      .populate('farmerId', 'name mobile village taluk')
      .populate('approvedBy', 'name officerId')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Report.countDocuments(filter);

    res.json({
      success: true,
      data: {
        reports,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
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

// @desc    Get single report details
// @route   GET /api/admin/report/:id
// @access  Private (Admin only)
const getReportDetails = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id)
      .populate('farmerId', '-password')
      .populate('approvedBy', 'name officerId role');

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Approve report with compensation
// @route   PATCH /api/admin/approve/:id
// @access  Private (Admin only)
const approveReport = async (req, res) => {
  try {
    const { ratePerAcre, remarks } = req.body;
    
    if (!ratePerAcre || ratePerAcre <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid rate per acre'
      });
    }

    const report = await Report.findById(req.params.id);
    
    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    if (report.status !== 'Pending' && report.status !== 'Under Review') {
      return res.status(400).json({
        success: false,
        message: `Cannot approve report with status: ${report.status}`
      });
    }

    // Calculate compensation
    const totalCompensation = report.affectedArea * ratePerAcre;

    // Update report
    report.status = 'Approved';
    report.ratePerAcre = ratePerAcre;
    report.totalCompensation = totalCompensation;
    report.adminRemarks = remarks || 'Approved by officer';
    report.approvedBy = req.user._id;
    report.approvedAt = Date.now();

    await report.save();

    // Log activity (optional)
    console.log(`✅ Report ${report._id} approved by ${req.user.name} for ₹${totalCompensation}`);

    res.json({
      success: true,
      message: 'Report approved successfully',
      data: {
        reportId: report._id,
        status: report.status,
        affectedArea: report.affectedArea,
        ratePerAcre: report.ratePerAcre,
        totalCompensation: report.totalCompensation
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

// @desc    Reject report
// @route   PATCH /api/admin/reject/:id
// @access  Private (Admin only)
const rejectReport = async (req, res) => {
  try {
    const { remarks } = req.body;
    
    if (!remarks) {
      return res.status(400).json({
        success: false,
        message: 'Please provide rejection remarks'
      });
    }

    const report = await Report.findById(req.params.id);
    
    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    if (report.status !== 'Pending' && report.status !== 'Under Review') {
      return res.status(400).json({
        success: false,
        message: `Cannot reject report with status: ${report.status}`
      });
    }

    // Update report
    report.status = 'Rejected';
    report.adminRemarks = remarks;
    report.approvedBy = req.user._id;
    report.approvedAt = Date.now();

    await report.save();

    res.json({
      success: true,
      message: 'Report rejected successfully',
      data: {
        reportId: report._id,
        status: report.status,
        remarks: report.adminRemarks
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

// @desc    Update report status to Under Review
// @route   PATCH /api/admin/review/:id
// @access  Private (Admin only)
const markAsUnderReview = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    
    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    if (report.status !== 'Pending') {
      return res.status(400).json({
        success: false,
        message: `Cannot mark report with status: ${report.status} as under review`
      });
    }

    report.status = 'Under Review';
    await report.save();

    res.json({
      success: true,
      message: 'Report marked as under review',
      data: {
        reportId: report._id,
        status: report.status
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

// @desc    Get dashboard statistics
// @route   GET /api/admin/stats
// @access  Private (Admin only)
const getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Get counts
    const [
      totalReports,
      pendingReports,
      approvedReports,
      rejectedReports,
      todayReports,
      highPriorityReports,
      totalCompensation
    ] = await Promise.all([
      Report.countDocuments(),
      Report.countDocuments({ status: 'Pending' }),
      Report.countDocuments({ status: 'Approved' }),
      Report.countDocuments({ status: 'Rejected' }),
      Report.countDocuments({ createdAt: { $gte: today, $lt: tomorrow } }),
      Report.countDocuments({ priority: { $in: ['High', 'Critical'] }, status: { $ne: 'Approved' } }),
      Report.aggregate([
        { $match: { status: 'Approved' } },
        { $group: { _id: null, total: { $sum: '$totalCompensation' } } }
      ])
    ]);

    // Get recent reports
    const recentReports = await Report.find()
      .populate('farmerId', 'name village')
      .sort({ createdAt: -1 })
      .limit(5);

    // Get reports by crop type
    const reportsByCrop = await Report.aggregate([
      { $group: { _id: '$cropType', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Get reports by damage reason
    const reportsByDamage = await Report.aggregate([
      { $group: { _id: '$damageReason', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({
      success: true,
      data: {
        overview: {
          totalReports,
          pendingReports,
          approvedReports,
          rejectedReports,
          todayReports,
          highPriorityReports,
          totalCompensation: totalCompensation[0]?.total || 0
        },
        recentReports,
        charts: {
          byCrop: reportsByCrop,
          byDamage: reportsByDamage
        }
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

// @desc    Get all farmers list (for admin)
// @route   GET /api/admin/farmers
// @access  Private (Admin only)
const getAllFarmers = async (req, res) => {
  try {
    const { search } = req.query;
    
    let filter = {};
    if (search) {
      filter.$or = [
        { name: new RegExp(search, 'i') },
        { mobile: new RegExp(search, 'i') },
        { village: new RegExp(search, 'i') }
      ];
    }

    const farmers = await Farmer.find(filter)
      .select('-password')
      .sort({ createdAt: -1 });

    // Get report counts for each farmer
    const farmersWithStats = await Promise.all(
      farmers.map(async (farmer) => {
        const reportCount = await Report.countDocuments({ farmerId: farmer._id });
        const approvedCompensation = await Report.aggregate([
          { $match: { farmerId: farmer._id, status: 'Approved' } },
          { $group: { _id: null, total: { $sum: '$totalCompensation' } } }
        ]);
        
        return {
          ...farmer.toObject(),
          reportCount,
          totalCompensation: approvedCompensation[0]?.total || 0
        };
      })
    );

    res.json({
      success: true,
      data: farmersWithStats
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
  getAllReports,
  getReportDetails,
  approveReport,
  rejectReport,
  markAsUnderReview,
  getDashboardStats,
  getAllFarmers
};