const DataStore = require('../services/dataStore');

// @desc    Submit public customer enquiry
// @route   POST /api/enquiries
// @access  Public
const submitEnquiry = async (req, res, next) => {
  try {
    const enquiry = await DataStore.createEnquiry(req.body);
    res.status(201).json({
      success: true,
      data: enquiry,
      message: 'Your enquiry has been received in our demo system. An advisor will contact you shortly.'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all enquiries (with optional status filter & pagination)
// @route   GET /api/enquiries
// @access  Private/Admin
const getEnquiries = async (req, res, next) => {
  try {
    const result = await DataStore.getEnquiries(req.query);
    res.status(200).json({
      success: true,
      data: result.items,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages
      },
      isDemo: true
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update enquiry status (New, Contacted, Follow-up, Closed)
// @route   PUT /api/enquiries/:id
// @access  Private/Admin
const updateEnquiryStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status value is required'
      });
    }

    const updated = await DataStore.updateEnquiryStatus(req.params.id, status);
    if (!updated) {
      return res.status(404).json({
        success: false,
        message: `Enquiry with ID '${req.params.id}' not found`
      });
    }

    res.status(200).json({
      success: true,
      data: updated,
      message: `Enquiry status updated to '${status}'`
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete demo enquiry
// @route   DELETE /api/enquiries/:id
// @access  Private/Admin
const deleteEnquiry = async (req, res, next) => {
  try {
    const deleted = await DataStore.deleteEnquiry(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: `Enquiry with ID '${req.params.id}' not found`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Demo enquiry removed successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitEnquiry,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry
};
