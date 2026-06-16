import Status from "../models/Status.js";

const statuses = [
  { key: "PENDING", label: "Pending", color: "yellow", applicableTo: ["BOOKING"] },

  { key: "CHECKED_IN", label: "Checked In", color: "blue", applicableTo: ["ROOM", "POOL"] },
  { key: "CHECKED_OUT", label: "Checked Out", color: "green", applicableTo: ["ROOM", "POOL"] },

  { key: "OUT_FOR_DELIVERY", label: "Out for Delivery", color: "orange", applicableTo: ["FOOD"] },
  { key: "DELIVERED", label: "Delivered", color: "green", applicableTo: ["FOOD"] },

  { key: "RESERVED", label: "Reserved", color: "red", applicableTo: ["TABLE"] },
  { key: "OPEN", label: "Open", color: "green", applicableTo: ["TABLE"] }
];

export const seedStatuses = async () => {
  await Status.deleteMany();
  await Status.insertMany(statuses);
  console.log("✅ Statuses seeded");
};