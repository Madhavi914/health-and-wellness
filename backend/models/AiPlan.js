import mongoose from "mongoose";

const aiPlanSchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  plan_type: { type: String, required: true },
  plan_content: { type: mongoose.Schema.Types.Mixed, required: true },
  created_at: { type: Date, default: Date.now },
});

export default mongoose.model("AiPlan", aiPlanSchema);
