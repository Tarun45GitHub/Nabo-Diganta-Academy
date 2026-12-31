import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import corsMiddleware from "./config/cors.js";
import notFound from "./middleware/notFound.middleware.js";
import errorHandler from "./middleware/error.middleware.js";
import apiRoutes from "./routes/index.js";

const app = express();

// Security
app.use(helmet());

// CORS
app.use(corsMiddleware);

// Body parsing
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Cookies
app.use(cookieParser());

app.use("/api/v1", apiRoutes);

// Health check
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Nabo-Diganta Academy API is running",
  });
});

// 404 handler
app.use(notFound);

// Error handler
app.use(errorHandler);

export default app;