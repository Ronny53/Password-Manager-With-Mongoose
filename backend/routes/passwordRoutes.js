import express from "express";
import { Password } from "../models/Password.js";
import { authenticate } from "../middleware/auth.js";
import { encrypt, decrypt } from "../utils/crypto.js";

const router = express.Router();

router.use(authenticate);

function toClientEntry(entry) {
  return {
    id: entry.id,
    site: entry.site,
    username: entry.username,
    password: decrypt(entry.password),
  };
}

router.get("/", async (req, res) => {
  try {
    const passwords = await Password.find({ userId: req.userId });
    res.json(passwords.map(toClientEntry));
  } catch {
    res.status(500).json({ message: "Failed to fetch passwords" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { id, site, username, password } = req.body;

    if (!id || !site || !username || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const entry = new Password({
      id,
      site,
      username,
      password: encrypt(password),
      userId: req.userId,
    });

    const result = await entry.save();
    res.status(201).json({
      success: true,
      message: "Password added successfully",
      data: toClientEntry(result),
    });
  } catch {
    res.status(500).json({ message: "Failed to save password" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { site, username, password } = req.body;

    if (!site || !username || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const entry = await Password.findOneAndUpdate(
      { id: req.params.id, userId: req.userId },
      { site, username, password: encrypt(password) },
      { new: true }
    );

    if (!entry) {
      return res.status(404).json({ message: "Password not found" });
    }

    res.json({
      success: true,
      message: "Password updated successfully",
      data: toClientEntry(entry),
    });
  } catch {
    res.status(500).json({ message: "Failed to update password" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const result = await Password.deleteOne({
      id: req.params.id,
      userId: req.userId,
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Password not found" });
    }

    res.json({
      success: true,
      message: "Password deleted successfully",
    });
  } catch {
    res.status(500).json({ message: "Failed to delete password" });
  }
});

export default router;
