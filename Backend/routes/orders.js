const express = require("express");
const jwt = require("jsonwebtoken");
const Order = require("../models/Order");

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

// get orders
router.get("/", async (req, res) => {
  try {
    const doc = await Order.findOne({ user: req.userId });
    res.json({ items: doc ? doc.items : [] });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// save orders
router.put("/", async (req, res) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items)) {
      return res.status(400).json({ message: "Invalid orders" });
    }
    await Order.findOneAndUpdate(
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