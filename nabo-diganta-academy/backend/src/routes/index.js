import { Router } from "express";
import authRoutes from "./auth.routes.js";

const router = Router();

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Nabo-Diganta Academy API",
    version: "1.0.0",
  });
});

// Authentication routes
router.use("/auth", authRoutes);

export default router;