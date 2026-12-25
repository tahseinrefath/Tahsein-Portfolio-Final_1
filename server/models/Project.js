import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    order: { type: Number, required: true },
    slug: { type: String, required: true, unique: true },
    meta: { type: String, required: true },
    titleMain: { type: String, required: true },
    titleItalic: { type: String, required: true },
    lead: { type: String, required: true },
    description: { type: String, required: true },
    githubUrl: { type: String, default: "" },
    caseStudyTitle: { type: String, required: true },
    caseStudyKicker: { type: String, required: true },
    highlights: [{ type: String }]
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
