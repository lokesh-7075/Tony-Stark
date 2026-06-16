import Table from "../models/Table.js";

/* =========================
   CREATE TABLE (ADMIN)
========================= */
export const createTable = async (req, res) => {
  try {
    const table = await Table.create({
      tableNumber: req.body.tableNumber,
      capacity: req.body.capacity,
      isAvailable: true
    });

    res.status(201).json(table);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   GET TABLES (ROLE AWARE)
========================= */
export const getTables = async (req, res) => {
  try {
    const role = req.user?.role;

    const tables =
      role === "ADMIN" || role === "SUPER_ADMIN"
        ? await Table.find()
        : await Table.find({ isAvailable: true });

    res.json(tables);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch tables" });
  }
};

/* =========================
   TOGGLE AVAILABILITY
========================= */
export const toggleTableAvailability = async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);

    if (!table) {
      return res.status(404).json({ message: "Table not found" });
    }

    table.isAvailable = !table.isAvailable;
    await table.save();

    res.json(table);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   DELETE TABLE
========================= */
export const deleteTable = async (req, res) => {
  try {
    await Table.findByIdAndDelete(req.params.id);
    res.json({ message: "Table deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};