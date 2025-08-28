import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Admin from "../models/adminModel.js";
import { adminMiddleware } from "../middlewares/auth.js";

const router = express.Router();

// ✅ Auto-create default admin if none exists
const ensureDefaultAdmin = async () => {
  const count = await Admin.countDocuments();
  if (count === 0) {
    const hashedPassword = await bcrypt.hash("admin@123", 10);

    const defaultAdmin = new Admin({
      name: "Default Admin",
      email: "studentneeds.admin@gmail.com",
      password: hashedPassword,
      mobile: "9999999999",
    });

    await defaultAdmin.save();
    console.log("✅ Default Admin created: studentneeds.admin@gmail.com / admin@123");
  }
};
ensureDefaultAdmin();

/**
 * ===========================
 *  ADMIN SIGNIN
 * =========================== 
 */
router.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email }).select("+password");
    if (!admin) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      message: "Signin successful",
      token,
      admin: { id: admin._id, email: admin.email, name: admin.name, mobile: admin.mobile },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * ===========================
 *  ADMIN UPDATE PROFILE
 * ===========================
 */
router.put("/update", adminMiddleware, async (req, res) => {
  try {
    const { name, email, password, mobile } = req.body;

    const admin = await Admin.findById(req.admin.id).select("+password");
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    if (name) admin.name = name;
    if (email) admin.email = email;
    if (mobile) admin.mobile = mobile;
    if (password) admin.password = await bcrypt.hash(password, 10);

    await admin.save();

    res.json({
      message: "Admin updated successfully",
      admin: { id: admin._id, email: admin.email, name: admin.name, mobile: admin.mobile },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;