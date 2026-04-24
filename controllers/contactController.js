const { createMessage } = require('../models/contactModel');

async function sendMessage(req, res, next) {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Please fill in all contact fields.' });
    }
    await createMessage({ name, email, message });
    res.status(201).json({ message: 'Thank you. Your message has been sent.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { sendMessage };
