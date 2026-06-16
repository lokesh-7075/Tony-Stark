import express from "express";
import {
  createPoolSlot,
  getPoolSlots,
  togglePoolSlot,
  deletePoolSlot
} from "../controllers/poolController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOrSuperAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

/* =========================
   PUBLIC READ (GUEST + USER)
   ========================= */
router.get("/", getPoolSlots); // role-aware
router.post("/", protect, adminOrSuperAdmin, createPoolSlot);
router.patch("/:id/toggle", protect, adminOrSuperAdmin, togglePoolSlot);
router.delete("/:id", protect, adminOrSuperAdmin, deletePoolSlot);

export default router;
