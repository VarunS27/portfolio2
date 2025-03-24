const express = require('express');
const router = express.Router();

const Message = require('../Models/Message');

// ✅ GET all messages
router.get('/', async (req, res) => {
  try {
    const messages = await Message.find();
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

// ✅ POST a new message
router.post('/', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const newMessage = new Message({ name, email, message });
    const savedMessage = await newMessage.save();

    console.log('New message saved:', savedMessage);

    res.status(201).json({ message: 'Message saved successfully!' });
  } catch (err) {
    console.error('Error saving message:', err);
    res.status(500).json({ error: 'Server error while saving message' });
  }
});

// ✅ DELETE a message by ID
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
