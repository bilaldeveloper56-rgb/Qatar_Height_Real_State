const express = require('express');
const router = express.Router();
const {
  submitEnquiry,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry
} = require('../controllers/enquiryController');
const { protect } = require('../middleware/auth');
const { enquiryLimiter } = require('../middleware/rateLimiter');
const { validateEnquiryInput } = require('../validators/enquiryValidator');

// Public enquiry submission with rate limiting and validation
router.post('/', enquiryLimiter, validateEnquiryInput, submitEnquiry);

// Protected Admin enquiry management
router.get('/', protect, getEnquiries);
router.put('/:id', protect, updateEnquiryStatus);
router.put('/:id/status', protect, updateEnquiryStatus);
router.patch('/:id/status', protect, updateEnquiryStatus);
router.delete('/:id', protect, deleteEnquiry);

module.exports = router;
