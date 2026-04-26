import mongoose from "mongoose";

const workoutLogSchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  exercise_name: { type: String, required: true },
  sets: { type: Number, default: null },
  reps: { type: Number, default: null },
  duration_minutes: { type: Number, default: null },
  calories_burned: { type: Number, default: null },
  recorded_at: { type: Date, default: Date.now },
});

export default mongoose.model("WorkoutLog", workoutLogSchema);
