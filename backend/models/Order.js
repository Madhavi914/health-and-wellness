import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  total: { type: Number, required: true },
  status: { type: String, default: "pending" },
  items: { type: mongoose.Schema.Types.Mixed, required: true },
  created_at: { type: Date, default: Date.now },
});

export default mongoose.model("Order", orderSchema);
