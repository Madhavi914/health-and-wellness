import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
  user_id: { type: String, required: true, unique: true },
  full_name: { type: String, default: "" },
  avatar_url: { type: String, default: null },
  age: { type: Number, default: null },
  gender: { type: String, default: null },
  height_cm: { type: Number, default: null },
  weight_kg: { type: Number, default: null },
  medical_history: { type: String, default: null },
  dietary_preferences: [{ type: String }],
  fitness_goal: { type: String, default: null },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

profileSchema.pre("save", function (next) {
  this.updated_at = new Date();
  next();
});

export default mongoose.model("Profile", profileSchema);
