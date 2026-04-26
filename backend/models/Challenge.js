import mongoose from "mongoose";

const challengeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  challenge_type: { type: String, default: "fitness" },
  target_value: { type: Number, default: 0 },
  start_date: { type: Date, default: Date.now },
  end_date: { type: Date, required: true },
  points_reward: { type: Number, default: 100 },
  created_at: { type: Date, default: Date.now },
});

export default mongoose.model("Challenge", challengeSchema);
