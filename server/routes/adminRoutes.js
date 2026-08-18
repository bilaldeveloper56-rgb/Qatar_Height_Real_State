const express = require('express');
const router = express.Router();
const { getSystemSettings, resetDemoDataset } = require('../controllers/adminController');
const { protect } = require('../middleware/auth');

router.get('/settings', protect, getSystemSettings);
router.post('/reset-demo', protect, resetDemoDataset);

module.exports = router;
