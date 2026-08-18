const DataStore = require('../services/dataStore');

// @desc    Get all amenities
// @route   GET /api/amenities
// @access  Public
const getAmenities = async (req, res, next) => {
  try {
    const amenities = await DataStore.getAmenities();
    res.status(200).json({
      success: true,
      data: amenities,
      isDemo: true,
      disclaimer: 'Amenities shown are concept demonstrations and subject to verification by project management.'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAmenities };
