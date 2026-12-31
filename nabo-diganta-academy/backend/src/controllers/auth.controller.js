import authService from "../services/auth.service.js";
import generateToken from "../utils/generateToken.js";
import { env } from "../config/environment.js";

const cookieOptions = {
  httpOnly: true,
  secure: env.nodeEnv === "production",
  sameSite: "strict",
  maxAge: 24 * 60 * 60 * 1000,
};

// Admin login
export const login = async (req, res, next) => {
  try {
    const admin = await authService.loginAdmin(req.body);

    const token = generateToken(admin._id);

    res.cookie("token", token, cookieOptions);

    res.status(200).json({
      success: true,
      message: "Admin login successful",
      data: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Admin profile
export const getProfile = async (req, res, next) => {
  try {
    const admin = await authService.getProfile(req.user.id);

    res.status(200).json({
      success: true,
      data: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Admin logout
export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: env.nodeEnv === "production",
    sameSite: "strict",
  });

  res.status(200).json({
    success: true,
    message: "Admin logged out successfully",
  });
};