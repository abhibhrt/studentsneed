import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters long"],
      maxlength: [100, "Name must not exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },
    phone: {
      type: String,
      trim: true,
      match: [/^[0-9]{10}$/, "Please provide a valid 10-digit phone number"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["General", "SC", "ST", "OBC"],
      trim: true,
    },
    course: {
      type: String,
      required: [true, "Course is required"],
    },
    dob: {
      type: Date,
      required: true,
    },
    scholarship: {
      type: String,
      required: [true, "Scholarship is required"],
    },
    studyBackground: {
      highSchool: {
        board: { type: String, required: true, trim: true },
        percentage: {
          type: Number,
          min: [0, "Percentage cannot be less than 0"],
          max: [100, "Percentage cannot exceed 100"],
          required: true,
        },
        yearOfPassing: {
          type: Number,
          required: true,
          min: [1900, "Year seems too old"],
          max: [new Date().getFullYear(), "Year cannot be in the future"],
        },
      },
      intermediate: {
        board: { type: String, required: true, trim: true },
        percentage: {
          type: Number,
          min: [0, "Percentage cannot be less than 0"],
          max: [100, "Percentage cannot exceed 100"],
          required: true,
        },
        yearOfPassing: {
          type: Number,
          required: true,
          min: [1900, "Year seems too old"],
          max: [new Date().getFullYear(), "Year cannot be in the future"],
        },
      },
    },
    address: {
      street: { type: String, trim: true },
      city: { type: String, trim: true },
      state: { type: String, trim: true },
      zip: { type: String, trim: true },
    },
    college: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "College",
      required: false,
    },
    status: {
      type: String,
      enum: ["pending", "applied", "failed", "rejected"],
      default: "pending",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

applicationSchema.index({ email: 1 });

const Application = mongoose.model("Application", applicationSchema);

export default Application;
