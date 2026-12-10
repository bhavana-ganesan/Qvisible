
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

// Public test route
router.get("/public", (req, res) => {
  res.json({
    success: true,
    message: "This is a public route"
  });
});

// Protected test route
router.get("/protected", authMiddleware, (req, res) => {
  res.json({
    success: true,
    message: "Welcome! You accessed a protected route.",
    user: req.user
  });
});

module.exports = router;
