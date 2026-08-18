const DataStore = require('../services/dataStore');

// @desc    Get dashboard metrics & statistical summary
// @route   GET /api/stats
// @access  Public / Admin
const getStats = async (req, res, next) => {
  try {
    const stats = await DataStore.getDashboardStats();
    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats };
