import jwt from "jsonwebtoken";
import { env } from "../config/environment.js";

const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
};

export default generateToken;