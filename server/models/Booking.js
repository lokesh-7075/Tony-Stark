import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    /* =========================
       GUEST DETAILS
    ========================= */
    name: {
      type: String,
      required: true,
      trim: true
    },

    phone: {
      type: String,
      required: true,
      trim: true,
      index: true
    },

    /* =========================
       WHAT IS BOOKED (ONLY ONE)
    ========================= */
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      default: null
    },

    food: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Food",
      default: null
    },

    table: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Table",
      default: null
    },

    pool: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PoolSlot",
      default: null
    },

    /* =========================
       BOOKING TYPE
    ========================= */
    type: {
      type: String,
      enum: ["ROOM", "FOOD", "TABLE", "POOL"],
      required: true
    },

    /* =========================
       EXTRA INFO
    ========================= */
    quantity: {
      type: Number,
      default: 1,
      min: 1
    },

    date: {
      type: Date,
      default: Date.now
    },

    totalPrice: {
      type: Number,
      default: 0,
      min: 0
    },

    /* =========================
       STATUS (SINGLE SOURCE OF TRUTH)
    ========================= */
    status: {
      type: String,
      enum: [
        // ROOM
        "BOOKED",
        "CHECKED_IN",
        "CHECKED_OUT",

        // FOOD
        "PENDING",
        "OUT_FOR_DELIVERY",
        "DELIVERED",

        // TABLE & POOL
        "ACTIVE",
        "INACTIVE",

        // COMMON
        "CANCELLED"
      ],
      default: "BOOKED"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);