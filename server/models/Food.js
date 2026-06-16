import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    image: { type: String, required: true },
    isAvailable: { type: Boolean, default: true } // ✅ IMPORTANT
  },
  { timestamps: true }
);

export default mongoose.model("Food", foodSchema);
