import express from "express";
import {
  createFood,
  getFood,
  getFoodById,
  toggleFoodAvailability
} from "../controllers/foodController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOrSuperAdmin } from "../middleware/roleMiddleware.js";
import { uploadFoodImage } from "../middleware/uploadFood.js";

const router = express.Router();

/* =========================
   PUBLIC READ (GUEST + ADMIN)
   ========================= */
router.get("/", getFood); // role-aware
router.get("/:id", getFoodById);
router.post("/", protect, adminOrSuperAdmin, uploadFoodImage.single("image"), createFood);
router.patch("/:id/availability", protect, adminOrSuperAdmin, toggleFoodAvailability);


export default router;
