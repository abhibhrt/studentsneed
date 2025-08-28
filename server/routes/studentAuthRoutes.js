import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import rateLimit from "express-rate-limit";
import StudentAuth from "../models/studentAuthModel.js";
import { generateOtp, sendOtpMail, storeOtp, verifyOtp } from "../utils/otpUtil.js";

const router = express.Router();

/**
 * ========================
 *  RATE LIMITING
 * ========================
 */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 10, // per IP
  message: { message: "Too many requests, try again later" },
});

/**
 * ========================
 *  SIGNUP WITH OTP
 * ========================
 */

// Step 1: Send OTP
router.post("/signup/send-otp", authLimiter, async (req, res) => {
  try {
    const { email } = req.body;

    // check duplicate
    const existing = await StudentAuth.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already registered" });

    const otp = generateOtp();
    storeOtp(email, otp);
    await sendOtpMail(email, otp);

    res.json({ message: "OTP sent to email" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Step 2: Verify OTP & Register
router.post("/signup/verify", authLimiter, async (req, res) => {
  try {
    const { name, email, otp, password } = req.body;

    if (!verifyOtp(email, otp)) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const student = new StudentAuth({ name, email, password: hashedPassword });
    await student.save();

    const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(201).json({
      message: "Signup successful",
      token,
      student: { id: student._id, name: student.name, email: student.email },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * ========================
 *  SIGNIN
 * ========================
 */
router.post("/signin", authLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await StudentAuth.findOne({ email }).select("+password");
    if (!student) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      message: "Signin successful",
      token,
      student: { id: student._id, name: student.name, email: student.email },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
