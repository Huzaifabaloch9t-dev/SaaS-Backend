const express = require("express");
const OpenAI = require("openai");

const auth = require("../middleware/Auth");
const Chat = require("../models/user");

const router = express.Router();

/* ================= OPENAI CONFIG ================= */
const openai = new OpenAI({
  apiKey: process.env.OPENAI_KEY,
});

/* ================= SEND MESSAGE ================= */
router.post("/", auth, async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    /* ===== OpenAI Response ===== */
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: message }],
    });

    const reply = completion.choices[0].message.content;

    /* ===== Save Chat History ===== */
    let chat = await Chat.findOne({ user: req.user._id });

    if (!chat) {
      chat = await Chat.create({
        user: req.user._id,
        messages: [],
      });
    }

    chat.messages.push({ role: "user", content: message });
    chat.messages.push({ role: "assistant", content: reply });

    await chat.save();

    res.json({ reply });
  } catch (error) {
    console.error("Chat Error:", error.message);
    res.status(500).json({ message: "AI response failed" });
  }
});

/* ================= GET CHAT HISTORY ================= */
router.get("/", auth, async (req, res) => {
  try {
    const chat = await Chat.findOne({ user: req.user._id });
    res.json(chat);
  } catch (error) {
    res.status(500).json({ message: "Failed to load chat" });
  }
});

module.exports = router;
