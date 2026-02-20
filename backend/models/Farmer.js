const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const farmerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true
  },
  mobile: {
    type: String,
    required: [true, 'Please add mobile number'],
    unique: true,
    trim: true,
    match: [/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian mobile number']
  },
  password: {
    type: String,
    required: [true, 'Please add a password'],
    minlength: 6
  },
  village: {
    type: String,
    required: [true, 'Please add village name'],
    trim: true
  },
  taluk: {
    type: String,
    required: [true, 'Please add taluk name'],
    trim: true
  },
  district: {
    type: String,
    required: [true, 'Please add district name'],
    trim: true,
    default: 'Davanagere'
  },
  aadhaarNumber: {
    type: String,
    trim: true,
    match: [/^\d{12}$/, 'Please enter a valid 12-digit Aadhaar number']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Encrypt password using bcrypt
farmerSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match farmer entered password to hashed password in database
farmerSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Farmer', farmerSchema);