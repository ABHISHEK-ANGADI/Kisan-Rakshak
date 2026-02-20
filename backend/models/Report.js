const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  farmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Farmer',
    required: true
  },
  farmerName: {
    type: String,
    required: true
  },
  mobile: {
    type: String,
    required: true
  },
  surveyNumber: {
    type: String,
    required: true,
    trim: true
  },
  cropType: {
    type: String,
    required: true,
    enum: ['Paddy', 'Maize', 'Cotton', 'Sugarcane', 'Vegetables', 'Fruits', 'Other']
  },
  damageReason: {
    type: String,
    required: true,
    enum: ['Flood', 'Heavy Rain', 'Drought', 'Pest Attack', 'Landslide', 'Hailstorm', 'Other']
  },
  affectedArea: {
    type: Number,
    required: true,
    min: 0.1
  },
  description: {
    type: String,
    default: '',
    trim: true
  },
  location: {
    lat: {
      type: Number,
      required: true
    },
    lng: {
      type: Number,
      required: true
    }
  },
  imageUrl: {
    type: String,
    required: true
  },
  imageKitFileId: {
    type: String
  },
  weatherVerified: {
    type: Boolean,
    default: false
  },
  weatherData: {
    type: mongoose.Schema.Types.Mixed,
    default: null
  },
  status: {
    type: String,
    enum: ['Pending', 'Under Review', 'Approved', 'Rejected'],
    default: 'Pending'
  },
  ratePerAcre: {
    type: Number,
    default: 0,
    min: 0
  },
  totalCompensation: {
    type: Number,
    default: 0,
    min: 0
  },
  adminRemarks: {
    type: String,
    default: ''
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  approvedAt: {
    type: Date
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium'
  }
}, {
  timestamps: true
});

// Auto-calculate priority based on damage reason and area
reportSchema.pre('save', function(next) {
  if (this.damageReason === 'Flood' || this.damageReason === 'Landslide') {
    this.priority = 'Critical';
  } else if (this.damageReason === 'Heavy Rain' || this.damageReason === 'Hailstorm') {
    this.priority = 'High';
  } else if (this.affectedArea > 5) {
    this.priority = 'High';
  } else if (this.affectedArea > 2) {
    this.priority = 'Medium';
  } else {
    this.priority = 'Low';
  }
  next();
});

// Index for faster queries
reportSchema.index({ status: 1, createdAt: -1 });
reportSchema.index({ farmerId: 1 });

module.exports = mongoose.model('Report', reportSchema);