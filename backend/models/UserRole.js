import mongoose from "mongoose";

const userRoleSchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  role: { type: String, enum: ["user", "trainer", "nutritionist", "doctor", "admin"], default: "user" },
}, { timestamps: true });

userRoleSchema.index({ user_id: 1, role: 1 }, { unique: true });

export default mongoose.model("UserRole", userRoleSchema);
