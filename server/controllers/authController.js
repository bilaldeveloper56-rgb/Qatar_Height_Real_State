const jwt = require('jsonwebtoken');
const DataStore = require('../services/dataStore');

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET || 'zamungkor_secure_demo_jwt_secret_key_2026',
    { expiresIn: '7d' }
  );
};

// @desc    Admin login
// @route   POST /api/auth/login
// @access  Public (Rate limited)
const loginAdmin = async (req, res, next) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const password = (req.body.password || '').trim();

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Both email and password are required'
      });
    }

    const admin = await DataStore.findAdminByEmail(email);

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password credentials'
      });
    }

    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password credentials'
      });
    }

    const token = generateToken(admin.id || admin._id);

    res.status(200).json({
      success: true,
      data: {
        id: admin.id || admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        isDemo: true,
        token
      },
      message: 'Authentication successful'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current logged in admin user
// @route   GET /api/auth/me
// @access  Private/Admin
const getMe = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      data: {
        id: req.admin.id || req.admin._id,
        name: req.admin.name,
        email: req.admin.email,
        role: req.admin.role,
        isDemo: true
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  loginAdmin,
  getMe
};
