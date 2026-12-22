import mongoose from "mongoose";

const moodSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  mood: { type: String, required: true, enum: ["Happy", "Calm", "Loved", "Sad", "Anxious", "Angry", "Tired", "Excited"] },
  note: { type: String, default: "", maxlength: 3000 },
  color: { type: String, default: "#f5a6b8" },
  artwork: { type: String, default: "" }
}, { timestamps: true });

export default mongoose.model("Mood", moodSchema);
