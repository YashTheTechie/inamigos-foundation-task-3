import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import Message from "./models/Message.js";

dotenv.config();

const app = express();

// CORS configuration (CLIENT_URL must NOT have a trailing slash)
app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cached MongoDB connection for Vercel Serverless Functions
let connPromise = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) return;
  if (!connPromise) {
    connPromise = mongoose
      .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 })
      .catch((err) => {
        connPromise = null; // allow retry on next request
        throw err;
      });
  }
  await connPromise;
}

// Nodemailer Gmail SMTP transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Gmail App Password
  },
});

// Escape user input before putting it into the HTML email
const escapeHtml = (str) =>
  str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Health check route
app.get("/", (req, res) => {
  res.json({ status: "Portfolio API is running" });
});

// Contact form submission route
app.post("/api/contact", async (req, res) => {
  try {
    const body = req.body || {};

    // Accept several field names (including "msg") so the frontend and backend can't drift apart
    const name = String(body.name || body.user_name || body.fullName || "").trim();
    const email = String(body.email || body.user_email || "").trim();
    const message = String(
      body.message || body.msg || body.user_message || ""
    ).trim();

    if (!name || !email || !message) {
      console.log("Missing fields. Received body:", req.body);
      return res.status(400).json({ error: "All fields are required." });
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }

    await connectDB();

    // 1. Save message to MongoDB Atlas
    await Message.create({ name, email, msg: message });

    // 2. Send email notification to your Gmail
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `New Portfolio Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `,
    });

    return res
      .status(200)
      .json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Contact submission error:", error);
    return res
      .status(500)
      .json({ error: "Failed to send message. Please try again later." });
  }
});

// Run local server only in non-production environments
const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

export default app;