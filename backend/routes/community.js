import express from "express";
import ForumPost from "../models/ForumPost.js";
import ForumComment from "../models/ForumComment.js";
import { authMiddleware, optionalAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/posts", optionalAuth, async (req, res) => {
  try {
    const items = await ForumPost.find().sort({ created_at: -1 }).limit(20);
    res.json(items.map((i) => ({ ...i.toObject(), id: i._id.toString() })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/posts", authMiddleware, async (req, res) => {
  try {
    const post = await ForumPost.create({ user_id: req.userId, ...req.body });
    res.json({ ...post.toObject(), id: post._id.toString() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/comments/:postId", optionalAuth, async (req, res) => {
  try {
    const items = await ForumComment.find({ post_id: req.params.postId }).sort({ created_at: 1 });
    res.json(items.map((i) => ({ ...i.toObject(), id: i._id.toString() })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/comments", authMiddleware, async (req, res) => {
  try {
    const comment = await ForumComment.create({ user_id: req.userId, ...req.body });
    res.json({ ...comment.toObject(), id: comment._id.toString() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
