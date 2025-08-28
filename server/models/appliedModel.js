import mongoose from "mongoose";

const appliedSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StudentAuth",
      required: true,
    },
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      required: true,
    },
    college: { type: mongoose.Schema.Types.ObjectId, ref: "College", required: true },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
    },
    paidAmount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

appliedSchema.index({ user: 1, application: 1 }, { unique: true });

const Applied = mongoose.model("Applied", appliedSchema);

export default Applied;
