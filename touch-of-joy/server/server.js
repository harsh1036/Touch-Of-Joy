const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Initialize express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Add a root route for Render health checks
app.get("/", (req, res) => {
  res.send("Touch Of Joy API is running...");
});

// Import Routes
const contactRoutes = require("./routes/contactRoutes");
app.use("/api/contact", contactRoutes);

// MongoDB Connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI || MONGO_URI === "your_mongodb_connection_string_here") {
  console.error("CRITICAL ERROR: Valid MONGO_URI is not defined in .env file");
  // Don't exit here so the process can still run for Render, but warn heavily
} else {
  mongoose.connect(MONGO_URI)
    .then(() => {
      console.log("MongoDB Connected Successfully");
    })
    .catch((err) => {
      console.error("MongoDB Connection Error: ", err);
    });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
