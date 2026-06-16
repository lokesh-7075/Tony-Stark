import express from "express";
import {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus
} from "../controllers/bookingController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOrSuperAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

/* =========================
   GUEST ROUTES (NO LOGIN)
   ========================= */
router.post("/", createBooking);
router.get("/my", getMyBookings);

/* =========================
   ADMIN ROUTES
   ========================= */
router.get("/admin", protect, adminOrSuperAdmin, getAllBookings);
router.patch(
  "/admin/:id/status",
  protect,
  adminOrSuperAdmin,
  updateBookingStatus
);

export default router;
