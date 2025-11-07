import express from "express";
import cors from "cors";
import { readFileSync } from "fs";
import Database from "better-sqlite3";
import { randomUUID } from "crypto";

const app = express();
app.use(cors());
app.use(express.json());

const db = new Database("data.db");
db.prepare(`CREATE TABLE IF NOT EXISTS votes (
  id TEXT PRIMARY KEY,
  user TEXT,
  characterId INTEGER,
  vote TEXT
)`).run();

const characters = JSON.parse(readFileSync("./backend/characters.json", "utf-8"));

// Get random character not yet voted on
app.get("/character/:user", (req, res) => {
  const { user } = req.params;
  const voted = db.prepare("SELECT characterId FROM votes WHERE user=?").all(user).map(v => v.characterId);
  const available = characters.filter(c => !voted.includes(c.id));
  if (available.length === 0) return res.json({ done: true });
  const random = available[Math.floor(Math.random() * available.length)];
  res.json(random);
});

// Record vote
app.post("/vote", (req, res) => {
  const { user, characterId, vote } = req.body;
  db.prepare("INSERT INTO votes VALUES (?, ?, ?, ?)").run(randomUUID(), user, characterId, vote);
  res.json({ ok: true });
});

// View votes
app.get("/votes/:user/:type", (req, res) => {
  const { user, type } = req.params;
  const results = db
    .prepare("SELECT characterId FROM votes WHERE user=? AND vote=?")
    .all(user, type)
    .map(v => characters.find(c => c.id === v.characterId));
  res.json(results);
});

app.listen(3001, () => console.log("Backend running on http://localhost:3001"));
