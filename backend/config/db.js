const mongoose = require('mongoose');
const Admin = require('../models/Admin');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    
    // Create default admin if not exists
    const adminExists = await Admin.findOne({ officerId: process.env.ADMIN_OFFICER_ID });
    
    if (!adminExists) {
      await Admin.create({
        name: process.env.ADMIN_NAME,
        officerId: process.env.ADMIN_OFFICER_ID,
        password: process.env.ADMIN_PASSWORD,
        role: process.env.ADMIN_ROLE
      });
      console.log('✅ Default admin created');
    }
    
    return conn;
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    throw error;
  }
};

module.exports = connectDB;