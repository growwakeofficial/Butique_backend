import express from "express";
import ChudidarDesign from "../data/Chudidarmodel.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ GET all (public)
router.get("/", (req, res) => res.json(ChudidarDesign));

// ✅ GET single by ID (public)
router.get("/:id", (req, res) => {
  const item = ChudidarDesign.find((i) => i.id === req.params.id);
  if (!item) return res.status(404).json({ message: "Not found" });
  res.json(item);
});

// ✅ Protected: Admin Add
router.post("/", authMiddleware, (req, res) => {
  const newItem = {
    id: `MGNCHD${1000 + ChudidarDesign.length + 1}`,
    ...req.body,
  };
  ChudidarDesign.push(newItem);
  res.status(201).json({ message: "Added", data: newItem });
});

// ✅ Protected: Update
router.put("/:id", authMiddleware, (req, res) => {
  const index = ChudidarDesign.findIndex((i) => i.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Not found" });
  ChudidarDesign[index] = { ...ChudidarDesign[index], ...req.body };
  res.json({ message: "Updated", data: ChudidarDesign[index] });
});

// ✅ Protected: Delete
router.delete("/:id", authMiddleware, (req, res) => {
  const index = ChudidarDesign.findIndex((i) => i.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Not found" });
  const removed = ChudidarDesign.splice(index, 1);
  res.json({ message: "Deleted", data: removed });
});

export default router;
