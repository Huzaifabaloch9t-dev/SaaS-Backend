const express = require("express");
const auth = require("../middleware/Auth");
const admin = require("../middleware/admin");
const User = require("../models/user");

const router = express.Router();

// GET all users (Admin only)
router.get("/users", auth, admin, async (req, res) => {
  try {
    const users = await User.find().select("-password"); // password hide
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
