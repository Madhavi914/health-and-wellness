import express from "express";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.get("/products", async (req, res) => {
  try {
    const items = await Product.find({ is_active: true }).sort({ created_at: -1 });
    res.json(items.map((i) => ({ ...i.toObject(), id: i._id.toString() })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/orders", authMiddleware, async (req, res) => {
  try {
    const items = await Order.find({ user_id: req.userId }).sort({ created_at: -1 });
    res.json(items.map((i) => ({ ...i.toObject(), id: i._id.toString() })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/orders", authMiddleware, async (req, res) => {
  try {
    const { total, items } = req.body;
    const order = await Order.create({ user_id: req.userId, total, items, status: "pending" });
    res.json({ ...order.toObject(), id: order._id.toString() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
