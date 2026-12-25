import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import Project from "./models/Project.js";
import ContactMessage from "./models/ContactMessage.js";
import ArcadeScore from "./models/ArcadeScore.js";
import { SEED_PROJECTS } from "./data/seedProjects.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/tahsein_portfolio";

app.use(cors());
app.use(express.json());

let dbConnected = false;
const memoryMessages = [];
const memoryScores = [];

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 2500 });
    dbConnected = true;
    console.log("MongoDB connected:", MONGODB_URI);

    const count = await Project.countDocuments();
    if (count === 0) {
      await Project.insertMany(SEED_PROJECTS);
      console.log("Auto-seeded projects collection.");
    }
  } catch (err) {
    dbConnected = false;
    console.warn("MongoDB not reachable, running with in-memory fallback:", err.message);
  }
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", db: dbConnected ? "connected" : "fallback" });
});

app.get("/api/projects", async (_req, res) => {
  try {
    if (dbConnected) {
      const projects = await Project.find().sort({ order: 1 }).lean();
      return res.json({ source: "mongodb", projects });
    }
    return res.json({ source: "fallback", projects: SEED_PROJECTS });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }
  try {
    if (dbConnected) {
      const saved = await ContactMessage.create({ name, email, message });
      return res.status(201).json({ ok: true, id: saved._id, storage: "mongodb" });
    }
    const entry = { id: Date.now().toString(), name, email, message, createdAt: new Date().toISOString() };
    memoryMessages.push(entry);
    return res.status(201).json({ ok: true, id: entry.id, storage: "memory" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.get("/api/arcade/scores", async (_req, res) => {
  try {
    if (dbConnected) {
      const scores = await ArcadeScore.find().sort({ hits: -1, createdAt: -1 }).limit(5).lean();
      return res.json({ scores });
    }
    return res.json({ scores: [...memoryScores].sort((a, b) => b.hits - a.hits).slice(0, 5) });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.post("/api/arcade/score", async (req, res) => {
  const { player = "Visitor", hits = 0, totalBricks = 1, customText = "DATA THAT SHIPS" } = req.body || {};
  try {
    if (dbConnected) {
      const saved = await ArcadeScore.create({ player, hits, totalBricks, customText });
      return res.status(201).json({ ok: true, score: saved });
    }
    const entry = { player, hits, totalBricks, customText, createdAt: new Date().toISOString() };
    memoryScores.push(entry);
    return res.status(201).json({ ok: true, score: entry });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.post("/api/chat", (req, res) => {
  const q = String(req.body?.message || "").toLowerCase();
  let reply =
    "I'm Tahsein's AI assistant! Ask me about his skills (Python, Flask, React, Power BI, SQL), projects (AI Business Detective, Digital Lost & Found, Nehru Canteen), education, or contact info.";
  if (/skill|stack|tech|python|react|power\s?bi|sql|mongo|flask/.test(q)) {
    reply =
      "Tahsein's core stack includes Python (95%), Flask (92%), Pandas (94%), Power BI (90%), MySQL (91%), MS Excel (92%), Scikit-learn, R Programming, React, Node.js, MongoDB, PostgreSQL, Pytest, and Agentic AI.";
  } else if (/project|detective|lost|canteen|work|built/.test(q)) {
    reply =
      "Key projects: 1) AI Business Detective (multi-format sales diagnostics + MAD/Isolation Forest + 48 pytest tests), 2) Digital Lost & Found (5-factor similarity matcher in 13 languages), and 3) Nehru Canteen System (1st Place at Celestra '26).";
  } else if (/award|celestra|win|prize|hackathon|research|paper|intern|npro/.test(q)) {
    reply =
      "Tahsein won 1st Place at the Celestra '26 Software Expo for the Nehru Canteen System, completed an R Programming internship at Npro Technologies (Bangalore), and co-authored 2 Machine Learning research papers.";
  } else if (/edu|college|degree|cgpa|grad|who|about/.test(q)) {
    reply =
      "Tahsein Refath M is a 2026 B.Sc. Computer Science with Data Science graduate from Nehru Arts and Science College (CGPA 7.1/10), based in Cholapuram, Thanjavur, India and available to join immediately in Bengaluru.";
  } else if (/contact|email|phone|whatsapp|hire|reach|cv|resume/.test(q)) {
    reply =
      "You can reach Tahsein at m.tahseinrifath@gmail.com or +91 9789530496 (WhatsApp), or use the 'Send a message' button in the Contact section!";
  }
  return res.json({ reply });
});

// Serve built React app in production
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.resolve(__dirname, "../client/dist");
app.use(express.static(clientDist));
app.get("*", (_req, res, next) => {
  res.sendFile(path.join(clientDist, "index.html"), (err) => {
    if (err) next();
  });
});

connectDB().finally(() => {
  app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
});
