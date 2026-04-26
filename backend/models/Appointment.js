import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  professional_id: { type: String, required: true },
  appointment_date: { type: Date, required: true },
  duration_minutes: { type: Number, default: 30 },
  status: { type: String, default: "pending" },
  notes: { type: String, default: null },
  created_at: { type: Date, default: Date.now },
});

export default mongoose.model("Appointment", appointmentSchema);
