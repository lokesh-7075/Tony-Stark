import Booking from "../models/Booking.js";
import Room from "../models/Room.js";
import Food from "../models/Food.js";
import Table from "../models/Table.js";
import PoolSlot from "../models/PoolSlot.js";

/* =========================
   CREATE BOOKING (GUEST)
========================= */
export const createBooking = async (req, res) => {
  try {
    let {
      type,
      refId,
      name,
      phone,
      quantity = 1,
      checkIn,
      checkOut,
      date
    } = req.body;

    if (!type || !refId || !name || !phone) {
      return res.status(400).json({ message: "Missing fields" });
    }

    type = type.toUpperCase(); // ROOM | FOOD | TABLE | POOL

    let payload = {
      name,
      phone,
      type,
      status: "PENDING"
    };

    /* ---------- ROOM ---------- */
    if (type === "ROOM") {
      if (!checkIn || !checkOut) {
        return res
          .status(400)
          .json({ message: "Check-in & Check-out required" });
      }

      const room = await Room.findById(refId);
      if (!room || !room.isAvailable) {
        return res.status(400).json({ message: "Room not available" });
      }

      const days =
        (new Date(checkOut) - new Date(checkIn)) /
        (1000 * 60 * 60 * 24);

      if (days <= 0) {
        return res.status(400).json({ message: "Invalid dates" });
      }

      room.isAvailable = false;
      await room.save();

      payload = {
        ...payload,
        room: refId,
        checkIn,
        checkOut,
        totalPrice: days * room.price,
        status: "BOOKED"
      };
    }

    /* ---------- FOOD ---------- */
    if (type === "FOOD") {
      const food = await Food.findById(refId);
      if (!food || !food.isAvailable) {
        return res.status(400).json({ message: "Food not available" });
      }

      payload = {
        ...payload,
        food: refId,
        quantity,
        totalPrice: food.price * quantity,
        status: "PENDING"
      };
    }

    /* ---------- TABLE ---------- */
    if (type === "TABLE") {
      const table = await Table.findById(refId);
      if (!table || !table.isAvailable) {
        return res.status(400).json({ message: "Table not available" });
      }

      table.isAvailable = false;
      await table.save();

      payload = {
        ...payload,
        table: refId,
        date: date || new Date(),
        status: "ACTIVE"
      };
    }

    /* ---------- POOL ---------- */
    if (type === "POOL") {
      const pool = await PoolSlot.findById(refId);
      if (!pool || !pool.isAvailable) {
        return res.status(400).json({ message: "Pool slot not available" });
      }

      pool.isAvailable = false;
      await pool.save();

      payload = {
        ...payload,
        pool: refId,
        date: date || new Date(),
        status: "ACTIVE"
      };
    }

    const booking = await Booking.create(payload);
    res.status(201).json(booking);
  } catch (err) {
    console.error("BOOKING ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   MY BOOKINGS (PHONE)
========================= */
export const getMyBookings = async (req, res) => {
  try {
    const { phone } = req.query;
    if (!phone) {
      return res.status(400).json({ message: "Phone required" });
    }

    const bookings = await Booking.find({ phone })
      .populate("room food table pool")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   ADMIN → ALL BOOKINGS
========================= */
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("room food table pool")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   ADMIN → UPDATE STATUS
========================= */
export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findById(req.params.id)
      .populate("room table pool");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const allowedStatuses = [
      "PENDING",
      "BOOKED",
      "ACTIVE",
      "CHECKED_IN",
      "CHECKED_OUT",
      "OUT_FOR_DELIVERY",
      "DELIVERED",
      "INACTIVE",
      "CANCELLED"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    booking.status = status;
    await booking.save();

    /* ---------- RELEASE RESOURCES ---------- */
    if (
      status === "CHECKED_OUT" ||
      status === "CANCELLED" ||
      status === "INACTIVE"
    ) {
      if (booking.room) {
        booking.room.isAvailable = true;
        await booking.room.save();
      }

      if (booking.table) {
        booking.table.isAvailable = true;
        await booking.table.save();
      }

      if (booking.pool) {
        booking.pool.isAvailable = true;
        await booking.pool.save();
      }
    }

    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};