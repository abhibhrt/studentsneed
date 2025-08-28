import jwt from "jsonwebtoken";
import StudentAuth from "../models/studentAuthModel.js";
import Admin from "../models/adminModel.js";

// Student Auth Middleware
export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await StudentAuth.findById(decoded.id);
    if (!user) return res.status(401).json({ message: "Invalid token" });

    req.user = { id: user._id, email: user.email };
    next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized" });
  }
};

// Admin Middleware
export const adminMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id);
    if (!admin) return res.status(401).json({ message: "Not an admin" });

    req.admin = { id: admin._id, email: admin.email };
    next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized" });
  }
};
