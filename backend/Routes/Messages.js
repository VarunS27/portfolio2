const express = require('express');
const router = express.Router();

const Message = require('../Models/Message'); // Assuming you're using Mongoose

// Get all messages
router.get('/', async (req, res) => {
  try {
    const messages = await Message.find(); // Fetch messages from MongoDB
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

module.exports = router;
