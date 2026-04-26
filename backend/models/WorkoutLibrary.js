import mongoose from "mongoose";

const workoutLibrarySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  category: { type: String, required: true },
  difficulty: { type: String, required: true },
  duration_minutes: { type: Number, default: null },
  video_url: { type: String, default: null },
  image_url: { type: String, default: null },
  created_at: { type: Date, default: Date.now },
});

export default mongoose.model("WorkoutLibrary", workoutLibrarySchema);
