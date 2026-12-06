import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import Message from "./models/Message.js";

dotenv.config();

const app = express();

// CORS configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cached MongoDB connection for Vercel Serverless Functions
let cachedConn = null;

async function connectDB() {
  if (cachedConn && mongoose.connection.readyState === 1) {
    return cachedConn;
  }
  cachedConn = await mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
  });
  return cachedConn;
}

// Nodemailer Gmail SMTP transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Health check route
app.get("/", (req, res) => {
  res.json({ status: "Portfolio API is running" });
});

// Contact form submission route
app.post("/api/contact", async (req, res) => {
  try {
    await connectDB();

    const body = req.body || {};
    const name = (body.name || body.user_name || body.fullName || "").trim();
    const email = (body.email || body.user_email || "").trim();
    const message = (body.message || body.user_message || "").trim();

    if (!name || !email || !message) {
      console.log("Missing fields. Received body:", req.body);
      return res.status(400).json({ error: "All fields are required." });
    }

    // 1. Save message to MongoDB Atlas
    await Message.create({ name, email, message });

    // 2. Send email notification to your Gmail
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `New Portfolio Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    });

    res.status(200).json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Contact submission error:", error);
    res.status(500).json({ error: "Failed to send message. Please try again later." });
  }
});

// Run local server only in non-production environments
const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

export default app;