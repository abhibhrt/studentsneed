import express from "express";
import Review from "../models/reviewModel.js";
import College from "../models/collegeModel.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = express.Router();

/**
 * =====================
 *  PUBLIC ROUTES
 * =====================
 */

// Get All Reviews of a College
router.get("/college/:collegeId", async (req, res) => {
  try {
    const reviews = await Review.find({ college: req.params.collegeId })
      .populate("user", "email") // student info
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * =====================
 *  STUDENT ROUTES
 * =====================
 */

// Add Review (Login Required)
router.post("/:collegeId", authMiddleware, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const { collegeId } = req.params;

    // check college exists
    const college = await College.findById(collegeId);
    if (!college) return res.status(404).json({ message: "College not found" });

    // check if already reviewed
    const existingReview = await Review.findOne({ college: collegeId, user: req.user.id });
    if (existingReview) {
      return res.status(400).json({ message: "You already reviewed this college" });
    }

    const review = new Review({
      college: collegeId,
      user: req.user.id,
      rating,
      comment,
    });

    await review.save();
    res.status(201).json(review);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update Review (Only Owner)
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) return res.status(404).json({ message: "Review not found" });
    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    review.rating = req.body.rating ?? review.rating;
    review.comment = req.body.comment ?? review.comment;

    await review.save();
    res.json(review);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete Review (Only Owner)
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) return res.status(404).json({ message: "Review not found" });
    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await review.deleteOne();
    res.json({ message: "Review deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
