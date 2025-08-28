import express from "express";
import Applied from "../models/appliedModel.js";
import Application from "../models/applicationModel.js";
import { adminOnly, protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

/**
 * ======================
 *   STUDENT ROUTES
 * ======================
 */

// Create Applied (Payment Record)
router.post("/pay", protect, async (req, res) => {
  try {
    const { paidAmount, applicationId } = req.body;

    // Find Application
    const application = await Application.findById(applicationId);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    // Create new Applied record
    const applied = new Applied({
      user: req.user.id,
      application: applicationId,
      college: application.college,
      paidAmount,
      paymentStatus: "paid",
    });

    await applied.save();

    // Update Application Status
    await Application.findByIdAndUpdate(
      applicationId,
      { status: "applied" },
      { new: true }
    ); 

    res.status(201).json(applied);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get My Applied Records
router.get("/me", protect, async (req, res) => {
  try {
    const applied = await Applied.find({ user: req.user.id })
      .populate("college")
      .populate("application");

    res.json(applied);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * ======================
 *   ADMIN ROUTES
 * ======================
 */

// Get All Applied (Admin Only)
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const applied = await Applied.find()
      .populate("user")
      .populate("college")
      .populate("application");

    res.json(applied);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update Applied (Admin Only)
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const applied = await Applied.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!applied) {
      return res.status(404).json({ message: "Applied not found" });
    }
    res.json(applied);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
