import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const generateToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });

/* USER REGISTER */
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (await User.findOne({ email })) {
    return res.status(400).json({ message: "User already exists" });
  }

  await User.create({ name, email, password });
  res.status(201).json({ message: "User registered successfully" });
};

/* LOGIN (ALL ROLES) */
export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !user.isActive) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  res.json({
    token: generateToken(user._id, user.role),
    user: {
      id: user._id,
      name: user.name,
      role: user.role
    }
  });
};

/* ONE-TIME SUPER ADMIN SETUP */
export const setupSuperAdmin = async (req, res) => {
  const exists = await User.findOne({ role: "SUPER_ADMIN" });
  if (exists) {
    return res.status(403).json({ message: "Super Admin already exists" });
  }

  const { name, email, password } = req.body;

  const superAdmin = await User.create({
    name,
    email,
    password,
    role: "SUPER_ADMIN"
  });

  res.status(201).json({
    message: "Super Admin created successfully",
    superAdmin: {
      id: superAdmin._id,
      email: superAdmin.email
    }
  });
};
