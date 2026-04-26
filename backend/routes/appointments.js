import express from "express";
import Appointment from "../models/Appointment.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  try {
    const items = await Appointment.find({ user_id: req.userId }).sort({ appointment_date: -1 });
    res.json(items.map((i) => ({ ...i.toObject(), id: i._id.toString() })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", authMiddleware, async (req, res) => {
  try {
    const apt = await Appointment.create({ user_id: req.userId, ...req.body });
    res.json({ ...apt.toObject(), id: apt._id.toString() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch("/:id/status", authMiddleware, async (req, res) => {
  try {
    const apt = await Appointment.findOneAndUpdate(
      { _id: req.params.id, user_id: req.userId },
      { status: req.body.status },
      { new: true }
    );
    if (!apt) return res.status(404).json({ error: "Not found" });
    res.json({ ...apt.toObject(), id: apt._id.toString() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
