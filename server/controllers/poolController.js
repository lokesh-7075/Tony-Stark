import PoolSlot from "../models/PoolSlot.js";

/* =========================
   CREATE POOL SLOT (ADMIN)
========================= */
export const createPoolSlot = async (req, res) => {
  try {
    const slot = await PoolSlot.create({
      time: req.body.time,
      maxPeople: req.body.maxPeople,
      isAvailable: true
    });

    res.status(201).json(slot);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   GET POOL SLOTS (ROLE AWARE)
========================= */
export const getPoolSlots = async (req, res) => {
  try {
    const role = req.user?.role;

    const slots =
      role === "ADMIN" || role === "SUPER_ADMIN"
        ? await PoolSlot.find()
        : await PoolSlot.find({ isAvailable: true });

    res.json(slots);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch pool slots" });
  }
};

/* =========================
   TOGGLE POOL SLOT
========================= */
export const togglePoolSlot = async (req, res) => {
  try {
    const slot = await PoolSlot.findById(req.params.id);

    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }

    slot.isAvailable = !slot.isAvailable;
    await slot.save();

    res.json(slot);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   DELETE POOL SLOT
========================= */
export const deletePoolSlot = async (req, res) => {
  try {
    await PoolSlot.findByIdAndDelete(req.params.id);
    res.json({ message: "Slot deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};