// controllers/plantController.js
import Plant from "../models/Plant.js";

// GET /api/plants
export const getPlants = async (req, res) => {
  try {
    const { search = "", category = "" } = req.query;
    const filter = {};

    if (search) {
      filter.name = { $regex: search, $options: "i" }; // case-insensitive
    }
    if (category) {
      filter.categories = { $regex: category, $options: "i" };
    }

    const plants = await Plant.find(filter).sort({ createdAt: -1 });
    res.json(plants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/plants
export const addPlant = async (req, res) => {
  try {
    const { name, price, categories, availability = true } = req.body;

    if (!name || price == null || !categories) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const payload = {
      name,
      price: Number(price),
      categories: Array.isArray(categories)
        ? categories
        : String(categories)
            .split(",")
            .map((c) => c.trim())
            .filter(Boolean),
      availability: Boolean(availability),
    };

    const savedPlant = await Plant.create(payload);
    res.status(201).json(savedPlant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/plants/:id
export const deletePlant = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Plant.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Plant not found" });
    res.json({ message: "Deleted", id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/plants/:id
export const updatePlant = async (req, res) => {
  try {
    const { id } = req.params;
    const payload = { ...req.body };

    if (payload.categories && !Array.isArray(payload.categories)) {
      payload.categories = String(payload.categories)
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);
    }
    if (payload.price != null) payload.price = Number(payload.price);

    const updated = await Plant.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Plant not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
