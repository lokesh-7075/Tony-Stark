import express from "express";
import {
  createAdmin,
  getAdmins,
  toggleAdminStatus,
  deleteAdmin,
  getStats
} from "../controllers/adminController.js";

import { protect } from "../middleware/authMiddleware.js";
import {
  superAdminOnly,
  adminOrSuperAdmin
} from "../middleware/roleMiddleware.js";

const router = express.Router();

/* =========================
   DASHBOARD (ADMIN + SUPER)
   ========================= */
router.get("/stats", protect, adminOrSuperAdmin, getStats);

/* =========================
   MANAGE ADMINS (SUPER ONLY)
   ========================= */
router.post("/admins", protect, superAdminOnly, createAdmin);
router.get("/admins", protect, superAdminOnly, getAdmins);
router.patch("/admins/:id/status", protect, superAdminOnly, toggleAdminStatus);
router.delete("/admins/:id", protect, superAdminOnly, deleteAdmin);

export default router;
