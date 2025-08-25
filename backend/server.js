// server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import plantRoutes from "./routes/plantroutes.js"; // ✅ make sure file name is correct (case-sensitive)

dotenv.config();

const app = express();

// Middleware
app.use(cors()); // You can configure allowed origins if needed
app.use(express.json());

// Routes
app.use("/api/plants", plantRoutes);

// Health check route
app.get("/", (_req, res) => {
  res.send("🌱 Plant Store API is running");
});

// Start server after DB connection
const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`🚀 Server running on http://localhost:${PORT}`)
  );
});

