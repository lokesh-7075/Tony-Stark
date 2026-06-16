import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";

import connectDB from "./config/db.js";

/* ROUTES */
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import roomRoutes from "./routes/roomRoutes.js";
import foodRoutes from "./routes/foodRoutes.js";
import tableRoutes from "./routes/tableRoutes.js";
import poolRoutes from "./routes/poolRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";

/* ERROR MIDDLEWARE */
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

/* =========================
   ENV & DB
   ========================= */
dotenv.config();
connectDB();

/* =========================
   APP INIT
   ========================= */
const app = express();

/* =========================
   GLOBAL MIDDLEWARE
   ========================= */
app.use(cors());
app.use(express.json());

/* =========================
   STATIC FILES
   ========================= */
app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"))
);

/* =========================
   BASE CHECK
   ========================= */
app.get("/", (req, res) => {
  res.send("Tony Stark Backend is running 🚀");
});

/* =========================
   AUTH / ADMIN
   ========================= */
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

/* =========================
   HOTEL MODULES
   ========================= */
app.use("/api/hotel/rooms", roomRoutes);
app.use("/api/hotel/food", foodRoutes);
app.use("/api/hotel/tables", tableRoutes);
app.use("/api/hotel/pool", poolRoutes);

/* =========================
   BOOKINGS (SINGLE API)
   ========================= */
app.use("/api/bookings", bookingRoutes);

/* =========================
   ERROR HANDLING
   ========================= */
app.use(notFound);
app.use(errorHandler);

/* =========================
   START SERVER
   ========================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
