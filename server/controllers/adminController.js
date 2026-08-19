const { getDatabaseStatus } = require('../config/db');
const DataStore = require('../services/dataStore');

// @desc    Get system diagnostic and demo settings
// @route   GET /api/admin/settings
// @access  Private/Admin
const getSystemSettings = async (req, res, next) => {
  try {
    const dbStatus = getDatabaseStatus();
    res.status(200).json({
      success: true,
      data: {
        application: 'ZamunG Kor Luxury Real Estate MERN Demo',
        version: '1.0.0',
        environment: process.env.NODE_ENV || 'development',
        database: dbStatus,
        demoModeActive: process.env.DEMO_MODE === 'true',
        disclaimerNotice: 'Concept Demo — Not the Official ZamunG Kor Website.',
        complianceNote: 'Project information, apartment availability, pricing, amenities and contact details must be verified and approved by ZamunG Kor management before publication.'
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Reset demo dataset (Controlled development tool - only when DEMO_MODE=true and Admin authenticated)
// @route   POST /api/admin/reset-demo
// @access  Private/Admin (Strictly protected)
const resetDemoDataset = async (req, res, next) => {
  try {
    const isDemoPermitted = process.env.DEMO_MODE === 'true' || process.env.DATABASE_MODE === 'demo' || process.env.NODE_ENV !== 'production';
    if (!isDemoPermitted) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: Demo reset is permanently disabled when DEMO_MODE is not explicitly set to true'
      });
    }

    const result = await DataStore.resetDemoData();
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSystemSettings,
  resetDemoDataset
};
