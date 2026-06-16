import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true // e.g., Deluxe Room
    },

    type: {
      type: String,
      enum: ["SINGLE", "DOUBLE", "DELUXE", "SUITE"],
      required: true
    },

    price: {
      type: Number,
      required: true
    },

    capacity: {
      type: Number,
      required: true
    },

    description: {
      type: String
    },

    /* ✅ IMAGE PATHS */
    images: {
      type: [String],
      default: [] // IMPORTANT: avoids undefined issues
    },

    /* ✅ AVAILABILITY */
    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Room", roomSchema);
