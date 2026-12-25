import dotenv from "dotenv";
import mongoose from "mongoose";
import Project from "./models/Project.js";
import { SEED_PROJECTS } from "./data/seedProjects.js";

dotenv.config();

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/tahsein_portfolio";

async function seed() {
  await mongoose.connect(uri);
  for (const proj of SEED_PROJECTS) {
    await Project.findOneAndUpdate({ slug: proj.slug }, proj, { upsert: true, new: true });
  }
  console.log(`Seeded ${SEED_PROJECTS.length} projects into MongoDB.`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed error:", err.message);
  process.exit(1);
});
