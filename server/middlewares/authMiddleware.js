import jwt from "jsonwebtoken";
import StudentAuth from "../models/studentAuthModel.js";
import Admin from "../models/adminModel.js";

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // check if student or admin
      let user =
        (await StudentAuth.findById(decoded.id)) ||
        (await Admin.findById(decoded.id));

      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      req.user = { id: user._id, email: user.email, role: user.name ? "admin" : "student" }; // simple role check
      next();
    } catch (error) {
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }
};

export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Admin access only" });
  }
};
