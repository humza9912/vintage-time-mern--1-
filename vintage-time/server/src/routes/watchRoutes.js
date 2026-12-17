import express from "express";
import mongoose from "mongoose";
import Watch from "../models/Watch.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const brand = typeof req.query.brand === "string" ? req.query.brand : "";
    const search = typeof req.query.search === "string" ? req.query.search.trim().slice(0, 100) : "";
    const filter = {};
    if (brand && brand !== "All") filter.brand = brand;
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.name = { $regex: escaped, $options: "i" };
    }

    const watches = await Watch.find(filter).sort({ createdAt: -1 });
    res.json(watches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Watch not found" });
    }
    const watch = await Watch.findById(req.params.id);
    if (!watch) return res.status(404).json({ message: "Watch not found" });
    res.json(watch);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const watch = await Watch.create(req.body);
    res.status(201).json(watch);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await Watch.findByIdAndDelete(req.params.id);
    res.json({ message: "Watch removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
