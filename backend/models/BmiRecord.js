import mongoose from "mongoose";

const bmiRecordSchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  height_cm: { type: Number, required: true },
  weight_kg: { type: Number, required: true },
  bmi: { type: Number, required: true },
  bmr: { type: Number, default: null },
  recorded_at: { type: Date, default: Date.now },
});

export default mongoose.model("BmiRecord", bmiRecordSchema);
