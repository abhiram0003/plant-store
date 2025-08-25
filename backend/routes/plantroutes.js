// routes/plantRoutes.js
import { Router } from "express";
import {
  getPlants,
  addPlant,
  deletePlant,
  updatePlant,
} from "../controllers/plantController.js";

const router = Router();

// GET all plants (with optional search & category filters)
router.get("/", getPlants);

// POST add new plant
router.post("/", addPlant);

// DELETE a plant by ID
router.delete("/:id", deletePlant);

// PUT update a plant by ID
router.put("/:id", updatePlant);

export default router;

