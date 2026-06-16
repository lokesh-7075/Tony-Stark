import Room from "../models/Room.js";

/* =========================
   CREATE ROOM (ADMIN ONLY)
   ========================= */
export const createRoom = async (req, res) => {
  try {
    const images = req.files?.map(
      (file) => `/uploads/rooms/${file.filename}`
    ) || [];

    const room = await Room.create({
      ...req.body,
      images,
      isAvailable: true
    });

    res.status(201).json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   GET ROOMS (ROLE AWARE)
   ========================= */
export const getRooms = async (req, res) => {
  try {
    const role = req.user?.role;

    const query =
      role === "ADMIN" || role === "SUPER_ADMIN"
        ? {}
        : { isAvailable: true };

    const rooms = await Room.find(query).sort({ createdAt: -1 });

    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   GET ROOM BY ID
   ========================= */
export const getRoomById = async (req, res) => {
  const room = await Room.findById(req.params.id);

  if (!room) {
    return res.status(404).json({ message: "Room not found" });
  }

  res.json(room);
};

/* =========================
   UPDATE ROOM
   ========================= */
export const updateRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    room.title = req.body.title ?? room.title;
    room.type = req.body.type ?? room.type;
    room.price = req.body.price ?? room.price;
    room.capacity = req.body.capacity ?? room.capacity;
    room.description = req.body.description ?? room.description;

    if (req.files?.length) {
      room.images = req.files.map(
        (file) => `/uploads/rooms/${file.filename}`
      );
    }

    await room.save();
    res.json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   TOGGLE AVAILABILITY
   ========================= */
export const toggleAvailability = async (req, res) => {
  const room = await Room.findById(req.params.id);

  if (!room) {
    return res.status(404).json({ message: "Room not found" });
  }

  room.isAvailable = !room.isAvailable;
  await room.save();

  res.json({
    isAvailable: room.isAvailable,
    message: "Availability updated"
  });
};

/* =========================
   DELETE ROOM
   ========================= */
export const deleteRoom = async (req, res) => {
  const room = await Room.findById(req.params.id);

  if (!room) {
    return res.status(404).json({ message: "Room not found" });
  }

  await room.deleteOne();
  res.json({ message: "Room deleted successfully" });
};
