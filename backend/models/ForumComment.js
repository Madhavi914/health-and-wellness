import mongoose from "mongoose";

const forumCommentSchema = new mongoose.Schema({
  post_id: { type: String, required: true },
  user_id: { type: String, required: true },
  content: { type: String, required: true },
  created_at: { type: Date, default: Date.now },
});

export default mongoose.model("ForumComment", forumCommentSchema);
