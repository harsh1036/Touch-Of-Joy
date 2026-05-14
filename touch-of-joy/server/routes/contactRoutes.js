const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const mongoose = require("mongoose");

// @route   POST /api/contact
// @desc    Save a contact message
// @access  Public
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Please provide all required fields" });
    }
    
    // Check if MongoDB is connected
    if (mongoose.connection.readyState !== 1) {
       return res.status(500).json({ error: "Database not connected yet. Please ensure MONGO_URI is configured correctly." });
    }

    const newContact = new Contact({
      name,
      email,
      message
    });

    await newContact.save();
    res.status(201).json({ message: "Thank you! Your message has been saved successfully." });
  } catch (error) {
    console.error("Contact Form Error:", error);
    res.status(500).json({ error: "Failed to save message. Please try again later." });
  }
});

module.exports = router;
