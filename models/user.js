const mongoose = require("mongoose"); // 🔹 ADD THIS

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "user" }, // optional role
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
