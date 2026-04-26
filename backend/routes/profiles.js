import express from "express";
import Profile from "../models/Profile.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  try {
    let profile = await Profile.findOne({ user_id: req.userId });
    if (!profile) {
      profile = await Profile.create({ user_id: req.userId });
    }
    const obj = profile.toObject();
    obj.id = obj._id.toString();
    obj.user_id = obj.user_id;
    res.json(obj);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/", authMiddleware, async (req, res) => {
  try {
    let profile = await Profile.findOne({ user_id: req.userId });
    if (!profile) {
      profile = await Profile.create({ user_id: req.userId, ...req.body });
    } else {
      Object.assign(profile, req.body);
      await profile.save();
    }
    const obj = profile.toObject();
    obj.id = obj._id.toString();
    res.json(obj);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
