const express = require('express');
const router = express.Router();

const Message = require('../Models/Message'); // Mongoose model

// GET all messages
router.get('/', async (req, res) => {
  try {
    const messages = await Message.find(); // Fetch messages from MongoDB
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

// DELETE a message by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: 'Invalid message ID' });
    }

    const deletedMessage = await Message.findByIdAndDelete(id);

    if (!deletedMessage) {
      return res.status(404).json({ error: 'Message not found' });
    }

    res.json({ message: 'Message deleted successfully!' });
  } catch (err) {
    console.error('Delete error:', err);
    res.status(500).json({ error: 'Server Error' });
  }
});

module.exports = router;
