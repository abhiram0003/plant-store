// src/services/api.js
import axios from "axios";

// backend URL (adjust if your backend runs on different port)
const API = axios.create({
  baseURL: "http://localhost:5000/api", 
});

// Get all plants
export const getPlants = async () => {
  try {
    const res = await API.get("/plants");
    return res.data;
  } catch (err) {
    console.error("Error fetching plants:", err);
    throw err;
  }
};

// Add new plant
export const addPlant = async (plantData) => {
  try {
    const res = await API.post("/plants", plantData);
    return res.data;
  } catch (err) {
    console.error("Error adding plant:", err);
    throw err;
  }
};

// Delete a plant
export const deletePlant = async (id) => {
  try {
    const res = await API.delete(`/plants/${id}`);
    return res.data;
  } catch (err) {
    console.error("Error deleting plant:", err);
    throw err;
  }
};

// Update a plant
export const updatePlant = async (id, plantData) => {
  try {
    const res = await API.put(`/plants/${id}`, plantData);
    return res.data;
  } catch (err) {
    console.error("Error updating plant:", err);
    throw err;
  }
};
