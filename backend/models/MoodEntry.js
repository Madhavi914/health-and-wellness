import mongoose from "mongoose";

const moodEntrySchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  mood: { type: Number, required: true, min: 1, max: 5 },
  note: { type: String, default: null },
  recorded_at: { type: Date, default: Date.now },
});

export default mongoose.model("MoodEntry", moodEntrySchema);
