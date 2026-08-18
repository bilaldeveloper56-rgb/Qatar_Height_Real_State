const DataStore = require('../services/dataStore');

// @desc    Get all apartments with filters, search, sort, pagination
// @route   GET /api/apartments
// @access  Public
const getApartments = async (req, res, next) => {
  try {
    const result = await DataStore.getApartments(req.query);
    res.status(200).json({
      success: true,
      data: result.items,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages
      },
      isDemo: true,
      disclaimer: 'Demo listings — all pricing, availability, and specs subject to official verification.'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single apartment by ID
// @route   GET /api/apartments/:id
// @access  Public
const getApartmentById = async (req, res, next) => {
  try {
    const apartment = await DataStore.getApartmentById(req.params.id);
    if (!apartment) {
      return res.status(404).json({
        success: false,
        message: `Apartment with ID '${req.params.id}' not found`
      });
    }

    res.status(200).json({
      success: true,
      data: apartment,
      isDemo: true
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new apartment
// @route   POST /api/apartments
// @access  Private/Admin
const createApartment = async (req, res, next) => {
  try {
    const newApartment = await DataStore.createApartment(req.body);
    res.status(201).json({
      success: true,
      data: newApartment,
      message: 'Demo apartment created successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update apartment
// @route   PUT /api/apartments/:id
// @access  Private/Admin
const updateApartment = async (req, res, next) => {
  try {
    const updated = await DataStore.updateApartment(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({
        success: false,
        message: `Apartment with ID '${req.params.id}' not found`
      });
    }

    res.status(200).json({
      success: true,
      data: updated,
      message: 'Demo apartment updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete apartment
// @route   DELETE /api/apartments/:id
// @access  Private/Admin
const deleteApartment = async (req, res, next) => {
  try {
    const deleted = await DataStore.deleteApartment(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: `Apartment with ID '${req.params.id}' not found`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Demo apartment removed successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getApartments,
  getApartmentById,
  createApartment,
  updateApartment,
  deleteApartment
};
