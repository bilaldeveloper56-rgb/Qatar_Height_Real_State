const express = require('express');
const router = express.Router();
const { seedProjects } = require('../data/seedData');

router.get('/', (req, res) => {
  res.json({ success: true, data: seedProjects, isDemo: true });
});

module.exports = router;
