import { Router } from "express";
import Mood from "../models/Mood.js";
import auth from "../middleware/auth.js";

const router = Router();
router.use(auth);

router.get("/", async (req, res) => {
  try {
    const moods = await Mood.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json({ moods });
  } catch { res.status(500).json({ message: "Could not load journal entries." }); }
});

router.post("/", async (req, res) => {
  try {
    const { mood, note = "", color = "#f5a6b8", artwork = "" } = req.body;
    if (!mood) return res.status(400).json({ message: "Choose a mood first." });
    if (artwork && artwork.length > 6_000_000) return res.status(413).json({ message: "Artwork is too large. Try a smaller drawing." });
    const entry = await Mood.create({ user: req.userId, mood, note, color, artwork });
    res.status(201).json({ mood: entry });
  } catch (err) { res.status(400).json({ message: err.message || "Could not save entry." }); }
});

router.delete("/:id", async (req, res) => {
  try {
    const result = await Mood.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!result) return res.status(404).json({ message: "Entry not found." });
    res.json({ message: "Entry deleted." });
  } catch { res.status(400).json({ message: "Invalid entry." }); }
});

export default router;
