import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import connectDB from "./config/db.js";

// Routes
import studentAuthRoutes from "./routes/studentAuthRoutes.js";
import collegeRoutes from "./routes/collegeRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import appliedRoutes from "./routes/appliedRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import adminAuthRoutes from "./routes/adminAuthRoutes.js";

// config
dotenv.config();

// DB connect
connectDB();

const app = express();

// ===========================
// Middlewares
// ===========================
app.use(express.json({ limit: "10mb" }));
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// Rate Limit (Global)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { message: "Too many requests, try again later" },
});
app.use(limiter);

// ===========================
// Routes
// ===========================
app.get("/", (req, res) => {
  res.json({ message: "Welcome to College Admission API 🚀" });
});

app.use("/api/auth", studentAuthRoutes);
app.use("/api/colleges", collegeRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/applied", appliedRoutes);
app.use("/api/reviews", reviewRoutes);  
app.use("/api/admin", adminAuthRoutes);

// ===========================
// Error Handling
// ===========================
app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error("❌ Error:", err.stack);
  res.status(500).json({ message: "Server error", error: err.message });
});

// ===========================
// Start Server
// ===========================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
