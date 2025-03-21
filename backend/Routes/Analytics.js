const express = require('express');
const router = express.Router();
const Analytics = require('../Models/Analytics'); // Assuming you have a model

// GET all analytics data
router.get('/', async (req, res) => {
  try {
    const data = await Analytics.find().sort({ _id: 1 }); // Sorted by date ascending
    res.json(data);
  } catch (error) {
    console.error('Error fetching analytics data:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
