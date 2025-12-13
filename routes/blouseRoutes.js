import express from "express";
import Blouse from "../models/Blouse.js";

const router = express.Router();

// ✅ Get all
router.get("/", async (req, res) => {
  const data = await Blouse.find();
  res.json(data);
});

// ✅ Get by ID
router.get("/:id", async (req, res) => {
  const item = await Blouse.findOne({ id: req.params.id });
  if (!item) return res.status(404).json({ message: "Not found" });
  res.json(item);
});

// ✅ Create new (Admin only)
router.post("/", async (req, res) => {
  try {
    const newItem = await Blouse.create(req.body);
    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ Update
router.put("/:id", async (req, res) => {
  try {
    const updated = await Blouse.findOneAndUpdate({ id: req.params.id }, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ Delete
router.delete("/:id", async (req, res) => {
  try {
    await Blouse.findOneAndDelete({ id: req.params.id });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
