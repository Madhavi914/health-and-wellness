import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import profileRoutes from "./routes/profiles.js";
import workoutRoutes from "./routes/workouts.js";
import dashboardRoutes from "./routes/dashboard.js";
import communityRoutes from "./routes/community.js";
import appointmentsRoutes from "./routes/appointments.js";
import aiPlansRoutes from "./routes/aiPlans.js";
import shopRoutes from "./routes/shop.js";
import leaderboardRoutes from "./routes/leaderboard.js";
import adminRoutes from "./routes/admin.js";
import { seedDatabase } from "./utils/seed.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:8080", credentials: true }));
app.use(express.json());

// Connect MongoDB
const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/vitality-hub";
mongoose
  .connect(mongoUri)
  .then(async () => {
    console.log("MongoDB connected");
    await seedDatabase();
  })
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/profiles", profileRoutes);
app.use("/api/workouts", workoutRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/community", communityRoutes);
app.use("/api/appointments", appointmentsRoutes);
app.use("/api/ai-plans", aiPlansRoutes);
app.use("/api/shop", shopRoutes);
app.use("/api/leaderboard", leaderboardRoutes);
app.use("/api/admin", adminRoutes);

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
