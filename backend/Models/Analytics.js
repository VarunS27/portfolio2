const mongoose = require('mongoose');

const AnalyticsSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    default: Date.now,
    index: true, // index for performance
  },
  dailyVisits: {
    type: Number,
    required: true,
    default: 0,
  },
  monthlyVisits: {
    type: Number,
    required: true,
    default: 0,
  },
  yearlyVisits: {
    type: Number,
    required: true,
    default: 0,
  },
});

module.exports = mongoose.model('Analytics', AnalyticsSchema);
