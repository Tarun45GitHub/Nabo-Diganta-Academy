import { Router } from "express";

import {
  login,
  logout,
  getProfile,
} from "../controllers/auth.controller.js";

import protect from "../middleware/auth.middleware.js";

const router = Router();

// Public route
router.post("/login", login);

// Protected routes
router.get("/profile", protect, getProfile);
router.post("/logout", protect, logout);

export default router;