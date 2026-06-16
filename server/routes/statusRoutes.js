import express from "express";
import { getStatuses, updateStatus } from "../controllers/statusController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOrSuperAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

/* ADMIN ONLY */
router.get("/", protect, adminOrSuperAdmin, getStatuses);
router.patch("/", protect, adminOrSuperAdmin, updateStatus);

export default router;