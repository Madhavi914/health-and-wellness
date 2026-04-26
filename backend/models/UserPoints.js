import mongoose from "mongoose";

const userPointsSchema = new mongoose.Schema({
  user_id: { type: String, required: true, unique: true },
  total_points: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  updated_at: { type: Date, default: Date.now },
});

export default mongoose.model("UserPoints", userPointsSchema);
