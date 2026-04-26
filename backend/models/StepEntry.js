import mongoose from "mongoose";

const stepEntrySchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  steps: { type: Number, required: true, default: 0 },
  goal: { type: Number, required: true, default: 10000 },
  recorded_date: { type: Date, required: true },
  created_at: { type: Date, default: Date.now },
});

stepEntrySchema.index({ user_id: 1, recorded_date: 1 }, { unique: true });

export default mongoose.model("StepEntry", stepEntrySchema);
