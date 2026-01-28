const express = require("express");
const User = require("../models/user");
const protect = require("../middleware/admin"); // ✅ make sure path correct

const router = express.Router();

router.get("/users", protect, async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
