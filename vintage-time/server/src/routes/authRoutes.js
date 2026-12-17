import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { getJwtSecret } from "../config/jwt.js";

const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, getJwtSecret(), { expiresIn: "7d" });
};

const asTrimmedString = (value) => (typeof value === "string" ? value.trim() : "");

router.post("/register", async (req, res) => {
  try {
    const name = asTrimmedString(req.body.name);
    const email = asTrimmedString(req.body.email).toLowerCase();
    const password = typeof req.body.password === "string" ? req.body.password : "";
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) {
      return res
        .status(400)
        .json({ message: "Name, a valid email, and a password of at least 6 characters are required" });
    }
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "User already exists" });

    const user = await User.create({ name, email, password });
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const email = asTrimmedString(req.body.email).toLowerCase();
    const password = typeof req.body.password === "string" ? req.body.password : "";
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
