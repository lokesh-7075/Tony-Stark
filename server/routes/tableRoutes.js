import express from "express";
import {
  createTable,
  getTables,
  toggleTableAvailability,
  deleteTable
} from "../controllers/tableController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOrSuperAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

/* =========================
   PUBLIC READ (GUEST + USER + ADMIN)
   ========================= */
router.get("/", getTables); // role-aware
router.post("/", protect, adminOrSuperAdmin, createTable);
router.patch("/:id/toggle", protect, adminOrSuperAdmin, toggleTableAvailability);
router.delete("/:id", protect, adminOrSuperAdmin, deleteTable);

export default router;
