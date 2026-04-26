import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Profile from "../models/Profile.js";
import UserRole from "../models/UserRole.js";
import UserPoints from "../models/UserPoints.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "vitality-hub-secret-key-change-in-production";

router.post("/signup", async (req, res) => {
  try {
    const { email, password, full_name } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password required" });

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "User already exists" });

    const user = await User.create({ email, password, full_name: full_name || "" });

    await Profile.create({ user_id: user._id.toString(), full_name: full_name || "" });
    await UserRole.create({ user_id: user._id.toString(), role: "user" });
    await UserPoints.create({ user_id: user._id.toString() });

    const token = jwt.sign({ userId: user._id.toString(), email: user.email }, JWT_SECRET);
    res.json({
      access_token: token,
      refresh_token: token,
      user: { id: user._id.toString(), email: user.email, user_metadata: { full_name: full_name || "" } },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

router.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    const valid = await user.comparePassword(password);
    if (!valid) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ userId: user._id.toString(), email: user.email }, JWT_SECRET);
    res.json({
      access_token: token,
      refresh_token: token,
      user: { id: user._id.toString(), email: user.email, user_metadata: { full_name: user.full_name } },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

router.get("/session", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });
    const profile = await Profile.findOne({ user_id: req.userId });
    res.json({
      user: {
        id: user._id.toString(),
        email: user.email,
        user_metadata: { full_name: user.full_name || profile?.full_name },
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
