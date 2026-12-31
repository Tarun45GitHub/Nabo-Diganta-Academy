import User from "../models/User.js";

class AuthService {
  // Create admin account
  async registerAdmin({ name, email, password }) {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new Error("Admin account already exists");
    }

    const admin = await User.create({
      name,
      email,
      password,
      role: "admin",
    });

    return {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    };
  }

  // Login admin
  async loginAdmin({ email, password }) {
    const admin = await User.findOne({ email }).select("+password");

    if (!admin) {
      throw new Error("Invalid email or password");
    }

    if (!admin.isActive) {
      throw new Error("Your account is inactive");
    }

    const isPasswordValid = await admin.comparePassword(password);

    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    return admin;
  }

  // Get admin profile
  async getProfile(userId) {
    const admin = await User.findById(userId);

    if (!admin || !admin.isActive) {
      throw new Error("Admin account not found");
    }

    return admin;
  }
}

export default new AuthService();