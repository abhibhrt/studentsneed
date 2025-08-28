import mongoose from "mongoose";

const collegeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "College name is required"],
      trim: true,
      unique: true,
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [2000, "Description too long"],
    },
    annualFees: {
      type: Number,
      required: [true, "Annual fees are required"],
      min: [0, "Annual fees cannot be negative"],
    },
    placement: {
      percentage: {
        type: Number,
        min: [0, "Placement % cannot be less than 0"],
        max: [100, "Placement % cannot exceed 100"],
        required: true,
      },
      highestPackage: {
        type: Number,
        required: [true, "Highest package is required"],
      },
      averagePackage: {
        type: Number,
        required: [true, "Average package is required"],
      },
    },
    images: [
      {
        url: { type: String, required: true },
        public_id: { type: String, required: true },
      },
    ],
    courses: [
      {
        name: { type: String, required: true, trim: true },
        feeStructure: {
          type: String,
          required: [true, "Fee structure PDF is required"],
        },
        seatsAvailable: {
          type: Number,
          required: [true, "Seats count is required"],
          min: [1, "Seats must be at least 1"],
        },
      },
    ],
    website: {
      type: String,
      trim: true,
      match: [
        /^(https?:\/\/[^\s$.?#].[^\s]*)$/i,
        "Please provide a valid URL",
      ],
    },
    scholarshipAvailable: {
      type: Boolean,
      default: false,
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

collegeSchema.index({ name: 1, city: 1 });

collegeSchema.set("toJSON", {
  transform: (doc, ret) => {
    delete ret.__v;
    return ret;
  },
});

const College = mongoose.model("College", collegeSchema);

export default College;