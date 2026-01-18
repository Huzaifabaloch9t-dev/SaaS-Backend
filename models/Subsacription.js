const mongoose = require("mongoose");

const subSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  plan: String,
  stripeCustomerId: String,
  status: String
});

export default mongoose.model("Subscription", subSchema);
