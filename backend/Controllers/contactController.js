const Message = require('../Models/Message');

const sendMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required!' });
    }

    // Optional email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email format!' });
    }

    const newMessage = new Message({
      name: name.trim(),
      email: email.trim(),
      message: message.trim()
    });

    await newMessage.save();

    res.status(201).json({
      success: true,
      message: 'Message sent successfully!',
      data: newMessage // Optional: include this if needed
    });
  } catch (error) {
    console.error('Error saving message:', error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { sendMessage };
