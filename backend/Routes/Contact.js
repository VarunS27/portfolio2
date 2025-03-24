const express = require('express');
const router = express.Router();

// Import the Contact model (make sure the path is correct)
const Contact = require('../Models/Contact');

// POST route for form submission
router.post('/contact', async (req, res) => {
  const { name, email, message } = req.body;

  try {
    // Create a new Contact instance
    const newContact = new Contact({
      name,
      email,
      message
    });

    // Save the contact message to MongoDB
    await newContact.save();

    console.log('Contact Form Data saved:', newContact);

    res.status(201).json({ message: 'Message received and saved!' });
  } catch (error) {
    console.error('Error saving contact message:', error);
    res.status(500).json({ error: 'Server error. Could not save message.' });
  }
});

// Optional: GET route for testing
router.get('/contact', (req, res) => {
  res.send('Contact API is running...');
});

module.exports = router;
