const express = require('express');
const router = express.Router();
const Analytics = require('../Models/Analytics');

// GET all analytics data sorted by date
router.get('/', async (req, res) => {
  try {
    const data = await Analytics.find().sort({ date: 1 }); // sort by actual date
    res.json(data);
  } catch (error) {
    console.error('Error fetching analytics data:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;