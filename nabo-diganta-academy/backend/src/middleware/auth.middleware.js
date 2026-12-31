import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { env } from "../config/environment.js";

const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized. Please login.",
      });
    }

    const decoded = jwt.verify(token, env.jwtSecret);

    const admin = await User.findById(decoded.id);

    if (!admin || !admin.isActive || admin.role !== "admin") {
      return res.status(401).json({
        success: false,
        message: "Invalid or inactive admin account.",
      });
    }

    req.user = {
      id: admin._id,
      role: admin.role,
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token.",
    });
  }
};

export default protect;