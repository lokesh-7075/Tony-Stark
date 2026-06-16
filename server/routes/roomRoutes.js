import express from "express";
import {
  createRoom,
  getRooms,
  getRoomById,
  updateRoom,
  toggleAvailability,
  deleteRoom
} from "../controllers/roomController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOrSuperAdmin } from "../middleware/roleMiddleware.js";
import { uploadRoomImages } from "../config/upload.js";

const router = express.Router();

/* =========================
   PUBLIC READ (GUEST + USER)
   ========================= */
router.get("/", getRooms);
router.get("/:id", getRoomById);

/* =========================
   ADMIN / SUPER ADMIN ONLY
   ========================= */

/* CREATE ROOM */
router.post(
  "/",
  protect,
  adminOrSuperAdmin,
  uploadRoomImages.array("images", 5),
  createRoom
);

/* UPDATE ROOM */
router.put(
  "/:id",
  protect,
  adminOrSuperAdmin,
  uploadRoomImages.array("images", 5),
  updateRoom
);

/* TOGGLE AVAILABILITY */
router.patch(
  "/:id/availability",
  protect,
  adminOrSuperAdmin,
  toggleAvailability
);

/* DELETE ROOM */
router.delete(
  "/:id",
  protect,
  adminOrSuperAdmin,
  deleteRoom
);

export default router;
