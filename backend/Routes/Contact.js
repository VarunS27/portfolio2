const express = require('express');
const router = express.Router();

// POST route for form submission
router.post('/contact', (req, res) => {
  const { name, email, message } = req.body;

  // Do something with the data (save to DB, send email, etc.)
  console.log('Contact Form Data:', name, email, message);

  res.status(200).json({ message: 'Message received!' });
});

// Optional: GET route for testing
router.get('/contact', (req, res) => {
  res.send('Contact API is running...');
});

module.exports = router;

