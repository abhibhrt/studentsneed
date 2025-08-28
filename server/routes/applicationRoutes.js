import express from "express";
import Application from "../models/applicationModel.js";
import { authMiddleware, adminMiddleware } from "../middlewares/auth.js";

const router = express.Router();

/**
 * ======================
 *   STUDENT ROUTES
 * ======================
 */

// Create Application (Student Only)
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { name, email, phone, category, course, dob, scholarship, studyBackground, address, college } = req.body;

    const application = new Application({
      name,
      email,
      phone,
      category,
      course,
      dob,
      scholarship,
      studyBackground,
      address,
      college,
    });

    await application.save();
    res.status(201).json(application);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get My Applications (Student Only)
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const applications = await Application.find({ email: req.user.email });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * ======================
 *   ADMIN ROUTES
 * ======================
 */

// Get All Applications (Admin Only)
router.get("/", adminMiddleware, async (req, res) => {
  try {
    const apps = await Application.find().populate("college");
    res.json(apps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update Application (Admin Only)
router.put("/:id", adminMiddleware, async (req, res) => {
  try {
    const app = await Application.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!app) return res.status(404).json({ message: "Application not found" });
    res.json(app);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;