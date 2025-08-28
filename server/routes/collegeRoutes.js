import express from "express";
import College from "../models/collegeModel.js";
import { cloudinaryHandler } from "../utils/cloudinary.js";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";
import fs from "fs";

const router = express.Router();

/**
 * ===========================
 *  PUBLIC ROUTES
 * ===========================
 */

//  Get All Colleges
router.get("/", async (req, res) => {
  try {
    const colleges = await College.find({ isActive: true });
    res.json(colleges);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//  Get College By ID
router.get("/:id", async (req, res) => {
  try {
    const college = await College.findById(req.params.id);
    if (!college) return res.status(404).json({ message: "College not found" });
    res.json(college);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * ===========================
 *  ADMIN ROUTES (CRUD)
 * ===========================
 */

//  Create College
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const {
      name,
      city,
      description,
      website,
      annualFees,
      scholarshipAvailable,
      placement,
      courses,
      images,
    } = req.body;

    const college = new College({
      name,
      city,
      description,
      website,
      annualFees,
      scholarshipAvailable,
      placement,
      courses,
      images,
    });

    await college.save();
    res.status(201).json(college);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

//  Update College
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const college = await College.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!college) return res.status(404).json({ message: "College not found" });
    res.json(college);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

//  Delete College
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const college = await College.findByIdAndDelete(req.params.id);
    if (!college) return res.status(404).json({ message: "College not found" });
    res.json({ message: "College deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * ===========================
 *  MEDIA UPLOAD (Admin only)
 * ===========================
 */

//  Upload Image
router.post("/:id/upload-image", protect, adminOnly, async (req, res) => {
  try {
    const { filePath } = req.body; // frontend se bhejna padega
    const upload = await cloudinaryHandler("add", filePath, "college_images");

    const college = await College.findById(req.params.id);
    if (!college) return res.status(404).json({ message: "College not found" });

    college.images.push({
      url: upload.url,
      public_id: upload.public_id,
    });
    await college.save();

    fs.unlinkSync(filePath);

    res.json(upload);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//  Upload PDF (Fee Structure)
router.post("/:id/upload-pdf", protect, adminOnly, async (req, res) => {
  try {
    const { filePath, courseName, seatsAvailable } = req.body;
    const upload = await cloudinaryHandler("add", filePath, "college_pdfs");

    const college = await College.findById(req.params.id);
    if (!college) return res.status(404).json({ message: "College not found" });

    college.courses.push({
      name: courseName,
      feeStructure: upload.url,
      seatsAvailable,
    });
    await college.save();

    fs.unlinkSync(filePath);

    res.json(upload);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//  Delete Image
router.delete("/:id/delete-image", protect, adminOnly, async (req, res) => {
  try {
    const { public_id } = req.body;

    await cloudinaryHandler("delete", public_id, "college_images");

    const college = await College.findById(req.params.id);
    if (!college) return res.status(404).json({ message: "College not found" });

    college.images = college.images.filter(
      (img) => img.public_id !== public_id
    );
    await college.save();

    res.json({ message: "Image deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
