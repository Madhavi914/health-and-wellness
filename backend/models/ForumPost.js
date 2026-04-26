import mongoose from "mongoose";

const forumPostSchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, default: "general" },
  likes: { type: Number, default: 0 },
  created_at: { type: Date, default: Date.now },
});

export default mongoose.model("ForumPost", forumPostSchema);
