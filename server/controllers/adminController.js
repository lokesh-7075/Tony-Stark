import User from "../models/User.js";
import Room from "../models/Room.js";
import Booking from "../models/Booking.js";
import Food from "../models/Food.js";
import Table from "../models/Table.js";
import PoolSlot from "../models/PoolSlot.js";
/* =========================
   CREATE ADMIN (SUPER ADMIN)
   ========================= */
export const createAdmin = async (req, res) => {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) {
    return res.status(400).json({ message: "Admin already exists" });
  }

  const admin = await User.create({
    name,
    email,
    password,
    role: "ADMIN",
    isActive: true
  });

  res.status(201).json({
    message: "Admin created successfully",
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      isActive: admin.isActive
    }
  });
};

/* =========================
   GET ALL ADMINS
   ========================= */
export const getAdmins = async (req, res) => {
  const admins = await User.find(
    { role: "ADMIN" },
    "-password"
  );

  res.json(admins);
};

/* =========================
   ENABLE / DISABLE ADMIN
   ========================= */
export const toggleAdminStatus = async (req, res) => {
  const admin = await User.findById(req.params.id);

  if (!admin || admin.role !== "ADMIN") {
    return res.status(404).json({ message: "Admin not found" });
  }

  admin.isActive = !admin.isActive;
  await admin.save();

  res.json({
    message: `Admin ${admin.isActive ? "enabled" : "disabled"}`,
    isActive: admin.isActive
  });
};

/* =========================
   DELETE ADMIN
   ========================= */
export const deleteAdmin = async (req, res) => {
  const admin = await User.findById(req.params.id);

  if (!admin || admin.role !== "ADMIN") {
    return res.status(404).json({ message: "Admin not found" });
  }

  await admin.deleteOne();
  res.json({ message: "Admin deleted successfully" });
};

/* =========================
   DASHBOARD STATS
   ========================= */
export const getStats = async (req, res) => {
  const rooms = await Room.countDocuments();
  const bookings = await Booking.countDocuments();
  const food = await Food.countDocuments();
  const tables = await Table.countDocuments();
  const poolSlots = await PoolSlot.countDocuments();

  res.json({ rooms, bookings, food, tables, poolSlots });
};