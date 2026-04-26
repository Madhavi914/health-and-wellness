import express from "express";
import UserPoints from "../models/UserPoints.js";
import Challenge from "../models/Challenge.js";
import ChallengeParticipant from "../models/ChallengeParticipant.js";
import { authMiddleware, optionalAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/points", optionalAuth, async (req, res) => {
  try {
    const items = await UserPoints.find().sort({ total_points: -1 }).limit(20);
    res.json(items.map((i) => ({ ...i.toObject(), id: i._id.toString() })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/challenges", optionalAuth, async (req, res) => {
  try {
    const items = await Challenge.find().sort({ end_date: 1 });
    res.json(items.map((i) => ({ ...i.toObject(), id: i._id.toString() })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/my-points", authMiddleware, async (req, res) => {
  try {
    let up = await UserPoints.findOne({ user_id: req.userId });
    if (!up) up = await UserPoints.create({ user_id: req.userId });
    res.json({ ...up.toObject(), id: up._id.toString() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/my-participations", authMiddleware, async (req, res) => {
  try {
    const items = await ChallengeParticipant.find({ user_id: req.userId });
    res.json(items.map((i) => ({ ...i.toObject(), id: i._id.toString() })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/join/:challengeId", authMiddleware, async (req, res) => {
  try {
    const existing = await ChallengeParticipant.findOne({ challenge_id: req.params.challengeId, user_id: req.userId });
    if (existing) return res.status(400).json({ error: "Already joined" });
    const cp = await ChallengeParticipant.create({ challenge_id: req.params.challengeId, user_id: req.userId });
    res.json({ ...cp.toObject(), id: cp._id.toString() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
