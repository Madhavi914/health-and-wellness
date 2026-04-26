import mongoose from "mongoose";

const challengeParticipantSchema = new mongoose.Schema({
  challenge_id: { type: String, required: true },
  user_id: { type: String, required: true },
  progress: { type: Number, default: 0 },
  joined_at: { type: Date, default: Date.now },
});

challengeParticipantSchema.index({ challenge_id: 1, user_id: 1 }, { unique: true });

export default mongoose.model("ChallengeParticipant", challengeParticipantSchema);
