import mongoose from "mongoose";

const statusSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      uppercase: true
    },

    label: {
      type: String,
      required: true
    },

    color: {
      type: String, // for UI (green, red, yellow)
      default: "gray"
    },

    applicableTo: {
      type: [String], // BOOKING, ROOM, FOOD, POOL, TABLE
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Status", statusSchema);
