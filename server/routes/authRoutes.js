import express from "express";
import {
  register,
  login,
  setupSuperAdmin
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/setup-super-admin", setupSuperAdmin);

export default router;
