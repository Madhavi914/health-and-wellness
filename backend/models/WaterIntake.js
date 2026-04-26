import mongoose from "mongoose";

const waterIntakeSchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  glasses: { type: Number, required: true, default: 1 },
  recorded_at: { type: Date, default: Date.now },
});

export default mongoose.model("WaterIntake", waterIntakeSchema);
