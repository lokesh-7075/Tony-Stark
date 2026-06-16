import mongoose from "mongoose";

const poolSlotSchema = new mongoose.Schema(
  {
    time: {
      type: String,
      required: true
    },
    maxPeople: {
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
 ❌ IMPORTANT:
 ❌ DO NOT add pre("save") hooks here
 ❌ That was causing: next is not a function
*/

export default mongoose.model("PoolSlot", poolSlotSchema);