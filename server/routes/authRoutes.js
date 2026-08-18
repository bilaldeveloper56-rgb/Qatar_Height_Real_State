const express = require('express');
const router = express.Router();
const { loginAdmin, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');
const { validateLoginInput } = require('../validators/authValidator');

router.post('/login', authLimiter, validateLoginInput, loginAdmin);
router.get('/me', protect, getMe);

module.exports = router;
