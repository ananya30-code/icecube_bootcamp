const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// Place an order
router.post("/", async (req, res) => {
  try {
    const { customerName, items } = req.body;

    if (!customerName || !items || items.length === 0) {
      return res.status(400).json({ message: "Invalid order" });
    }

    const total = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = new Order({
      customerName,
      items,
      total
    });

    await order.save();

    res.status(201).json({
      message: "Order placed successfully!",
      order
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Get all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;