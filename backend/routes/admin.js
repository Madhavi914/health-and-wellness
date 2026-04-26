import express from "express";
import UserRole from "../models/UserRole.js";
import Profile from "../models/Profile.js";
import Order from "../models/Order.js";
import ForumPost from "../models/ForumPost.js";
import WorkoutLibrary from "../models/WorkoutLibrary.js";
import Product from "../models/Product.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

const isAdmin = async (userId) => {
  const r = await UserRole.findOne({ user_id: userId, role: "admin" });
  return !!r;
};

router.use(authMiddleware);

router.get("/check", async (req, res) => {
  try {
    const admin = await isAdmin(req.userId);
    res.json({ isAdmin: admin });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/stats", async (req, res) => {
  try {
    const admin = await isAdmin(req.userId);
    if (!admin) return res.status(403).json({ error: "Forbidden" });

    const [profiles, orders, forumPosts, workouts] = await Promise.all([
      Profile.countDocuments(),
      Order.countDocuments(),
      ForumPost.countDocuments(),
      WorkoutLibrary.countDocuments(),
    ]);

    res.json({ profiles, orders, forumPosts, workouts });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/products", async (req, res) => {
  try {
    const admin = await isAdmin(req.userId);
    if (!admin) return res.status(403).json({ error: "Forbidden" });

    const items = await Product.find().sort({ created_at: -1 });
    res.json(items.map((i) => ({ ...i.toObject(), id: i._id.toString() })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/products", async (req, res) => {
  try {
    const admin = await isAdmin(req.userId);
    if (!admin) return res.status(403).json({ error: "Forbidden" });

    const product = await Product.create(req.body);
    res.json({ ...product.toObject(), id: product._id.toString() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/products/:id", async (req, res) => {
  try {
    const admin = await isAdmin(req.userId);
    if (!admin) return res.status(403).json({ error: "Forbidden" });

    await Product.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
