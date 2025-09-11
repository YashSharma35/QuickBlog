// routes/newsletter.js
import express from 'express';
import Subscriber from '../models/Subscriber.js';
import nodemailer from 'nodemailer';

const router = express.Router();

router.post('/subscribe', async (req, res) => {
  const { email } = req.body;

  try {
    // Avoid duplicate emails
    const existing = await Subscriber.findOne({ email });
    if (existing) return res.status(400).json({ message: "Already Subscribed!" });

    await Subscriber.create({ email });

    // Optional: Send welcome email using Nodemailer here itself
    // await sendWelcomeEmail(email);

    res.status(200).json({ message: "Subscribed successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;
