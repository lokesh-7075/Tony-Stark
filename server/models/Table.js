import mongoose from "mongoose";

const tableSchema = new mongoose.Schema(
  {
    tableNumber: {
      type: Number,
      required: true
    },
    capacity: {
      type: Number,
      required: true
    },
    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

/*
 ❌ DO NOT use pre("save") here
*/

export default mongoose.model("Table", tableSchema);