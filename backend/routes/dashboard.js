import express from "express";
import Profile from "../models/Profile.js";
import WaterIntake from "../models/WaterIntake.js";
import MoodEntry from "../models/MoodEntry.js";
import StepEntry from "../models/StepEntry.js";
import BmiRecord from "../models/BmiRecord.js";
import WorkoutLog from "../models/WorkoutLog.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.get("/profile-name", authMiddleware, async (req, res) => {
  try {
    const p = await Profile.findOne({ user_id: req.userId });
    res.json({ full_name: p?.full_name || "" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/water", authMiddleware, async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];
    const start = new Date(today);
    const items = await WaterIntake.find({
      user_id: req.userId,
      recorded_at: { $gte: start },
    });
    const glasses = items.reduce((s, i) => s + (i.glasses || 0), 0);
    res.json({ glasses });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/water", authMiddleware, async (req, res) => {
  try {
    const { glasses } = req.body;
    if (glasses > 0) {
      await WaterIntake.create({ user_id: req.userId, glasses });
    }
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/mood", authMiddleware, async (req, res) => {
  try {
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const items = await MoodEntry.find({ user_id: req.userId, recorded_at: { $gte: weekAgo } }).sort({ recorded_at: 1 });
    res.json(items.map((i) => ({ ...i.toObject(), id: i._id.toString() })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/mood", authMiddleware, async (req, res) => {
  try {
    const log = await MoodEntry.create({ user_id: req.userId, mood: req.body.mood });
    res.json({ ...log.toObject(), id: log._id.toString() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/steps", authMiddleware, async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];
    const entry = await StepEntry.findOne({ user_id: req.userId, recorded_date: today });
    res.json(entry ? { steps: entry.steps, goal: entry.goal } : { steps: 0, goal: 10000 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/steps/week", authMiddleware, async (req, res) => {
  try {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const items = await StepEntry.find({
      user_id: req.userId,
      recorded_date: { $gte: weekAgo },
    }).sort({ recorded_date: 1 });
    res.json(items.map((i) => ({ recorded_date: i.recorded_date, steps: i.steps })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/steps", authMiddleware, async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];
    const { steps, goal = 10000 } = req.body;
    const clamped = Math.max(0, Math.min(999999, steps || 0));
    await StepEntry.findOneAndUpdate(
      { user_id: req.userId, recorded_date: today },
      { user_id: req.userId, steps: clamped, goal, recorded_date: today },
      { upsert: true, new: true }
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/bmi", authMiddleware, async (req, res) => {
  try {
    const record = await BmiRecord.create({ user_id: req.userId, ...req.body });
    res.json({ ...record.toObject(), id: record._id.toString() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/workout-logs", authMiddleware, async (req, res) => {
  try {
    const items = await WorkoutLog.find({ user_id: req.userId }).sort({ recorded_at: -1 }).limit(5);
    res.json(items.map((i) => ({ ...i.toObject(), id: i._id.toString() })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/workout-logs", authMiddleware, async (req, res) => {
  try {
    const log = await WorkoutLog.create({ user_id: req.userId, ...req.body });
    res.json({ ...log.toObject(), id: log._id.toString() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
