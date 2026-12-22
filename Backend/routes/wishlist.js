const express = require("express");
const jwt = require("jsonwebtoken");
const Wishlist = require("../models/Wishlist");

const router = express.Router();

// login check
router.use((req, res, next) => {
  try {
    const decoded = jwt.verify(req.cookies.token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ message: "Not logged in" });
  }
});

// get wishlist
router.get("/", async (req, res) => {
  try {
    const list = await Wishlist.findOne({ user: req.userId });
    res.json({ items: list ? list.items : [] });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// save wishlist
router.put("/", async (req, res) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items)) {
      return res.status(400).json({ message: "Invalid wishlist" });
    }
    await Wishlist.findOneAndUpdate(
      { user: req.userId },
      { items },
      { upsert: true }
    );
    res.json({ items });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;