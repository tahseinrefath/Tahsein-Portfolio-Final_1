import mongoose from "mongoose";

const arcadeScoreSchema = new mongoose.Schema(
  {
    player: { type: String, default: "Guest", trim: true, maxlength: 40 },
    hits: { type: Number, required: true, min: 0 },
    totalBricks: { type: Number, required: true, min: 1 },
    customText: { type: String, default: "DATA THAT SHIPS", maxlength: 40 }
  },
  { timestamps: true }
);

export default mongoose.model("ArcadeScore", arcadeScoreSchema);
