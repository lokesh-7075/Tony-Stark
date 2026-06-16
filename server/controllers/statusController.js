import Status from "../models/Status.js";

/* GET ALL STATUSES */
export const getStatuses = async (req, res) => {
  const statuses = await Status.find().sort({ key: 1 });
  res.json(statuses);
};

/* UPDATE STATUS */
export const updateStatus = async (req, res) => {
  const { bookingId, statusKey } = req.body;

  const status = await Status.findOne({ key: statusKey });
  if (!status) {
    return res.status(404).json({ message: "Invalid status" });
  }

  const booking = await Booking.findById(bookingId);
  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  booking.status = status._id;
  await booking.save();

  res.json({ message: "Status updated", booking });
};