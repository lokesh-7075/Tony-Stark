import Food from "../models/Food.js";

/* CREATE */
export const createFood = async (req, res) => {
  const food = await Food.create({
    ...req.body,
    image: `/uploads/food/${req.file.filename}`,
    isAvailable: true
  });
  res.status(201).json(food);
};

/* READ (ROLE AWARE) */
export const getFood = async (req, res) => {
  const role = req.user?.role;

  const food =
    role === "ADMIN" || role === "SUPER_ADMIN"
      ? await Food.find().sort({ createdAt: -1 })     // ✅ ADMIN
      : await Food.find({ isAvailable: true }).sort({ createdAt: -1 });

  res.json(food);
};

/* SINGLE FOOD */
export const getFoodById = async (req, res) => {
  const food = await Food.findById(req.params.id);
  if (!food) return res.status(404).json({ message: "Food not found" });
  res.json(food);
};

/* TOGGLE */
export const toggleFoodAvailability = async (req, res) => {
  const food = await Food.findById(req.params.id);
  if (!food) return res.status(404).json({ message: "Food not found" });

  food.isAvailable = !food.isAvailable;
  await food.save();

  res.json(food);
};
