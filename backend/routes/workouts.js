import express from "express";
import WorkoutLibrary from "../models/WorkoutLibrary.js";
import WorkoutLog from "../models/WorkoutLog.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// ✅ WORKOUT LIBRARY (FIXED: ensures video_url is always included)
router.get("/library", async (req, res) => {
  try {
    const items = await WorkoutLibrary.find().sort({ created_at: -1 });

    const formatted = items.map((i) => ({
      id: i._id.toString(),
      title: i.title,
      description: i.description || null,
      category: i.category,
      difficulty: i.difficulty,
      duration_minutes: i.duration_minutes || null,
      image_url: i.image_url || null,

      // 🔥 FIX: support both naming conventions
      video_url: i.video_url || i.videoUrl || null,
    }));

    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ WORKOUT LOGS (unchanged)
router.get("/logs", authMiddleware, async (req, res) => {
  try {
    const items = await WorkoutLog.find({ user_id: req.userId })
      .sort({ recorded_at: -1 })
      .limit(5);

    res.json(items.map((i) => ({ ...i.toObject(), id: i._id.toString() })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ CREATE WORKOUT LOG (unchanged)
router.post("/logs", authMiddleware, async (req, res) => {
  try {
    const log = await WorkoutLog.create({ user_id: req.userId, ...req.body });
    res.json({ ...log.toObject(), id: log._id.toString() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
