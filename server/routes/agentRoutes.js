const express = require('express');
const router = express.Router();
const { seedAgents } = require('../data/seedData');

router.get('/', (req, res) => {
  res.json({ success: true, data: seedAgents, isDemo: true });
});

module.exports = router;
