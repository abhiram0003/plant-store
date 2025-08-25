import mongoose from "mongoose";

const plantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  categories: [{ type: String, required: true }],
  availability: { type: Boolean, default: true }
});

const Plant = mongoose.model("Plant", plantSchema);
export default Plant;
