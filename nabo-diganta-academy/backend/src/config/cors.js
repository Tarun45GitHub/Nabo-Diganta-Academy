import cors from "cors";
import { env } from "./environment.js";

const corsOptions = {
  origin: env.clientUrl,
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
};

const corsMiddleware = cors(corsOptions);

export default corsMiddleware;