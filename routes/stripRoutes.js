const express = require("express");
const Stripe = require("stripe");
const auth = require("../middleware/Auth");
const Subscription = require("../models/Subsacription");

const router = express.Router();

/* ================= STRIPE CONFIG ================= */
const stripe = new Stripe(process.env.STRIPE_SECRET);

/* ================= CREATE CHECKOUT SESSION ================= */
router.post("/create-checkout-session", auth, async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "subscription",

      line_items: [
        {
          price: process.env.STRIPE_PRICE_ID,
          quantity: 1,
        },
      ],

      success_url: "http://localhost:3000/dashboard?success=true",
      cancel_url: "http://localhost:3000/dashboard?canceled=true",
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error("Stripe Error:", error.message);
    res.status(500).json({ message: "Stripe session failed" });
  }
});

module.exports = router;
