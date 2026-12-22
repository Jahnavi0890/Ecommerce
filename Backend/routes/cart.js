const express = require("express");
const jwt = require("jsonwebtoken");
const Cart = require("../models/Cart");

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

// get cart
router.get("/", async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.userId });
    res.json({ items: cart ? cart.items : [] });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// save cart
router.put("/", async (req, res) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items)) {
      return res.status(400).json({ message: "Invalid cart" });
    }
    const count = items.reduce((sum, i) => sum + Number(i?.qty || 0), 0);
    if (count > 30) {
      return res.status(400).json({ message: "Maximum 30 products allowed" });
    }
    await Cart.findOneAndUpdate(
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