import express from "express";
import mongoose from "mongoose";
import Order from "../models/Order.js";
import Watch from "../models/Watch.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

const MAX_QTY_PER_WATCH = 10;
const ORDER_STATUSES = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

const releaseStock = async (reserved) => {
  await Promise.all(
    reserved.map(({ watchId, qty }) => Watch.updateOne({ _id: watchId }, { $inc: { stock: qty } }))
  );
};

router.post("/", protect, async (req, res) => {
  const reserved = [];
  try {
    const { items, shippingAddress } = req.body;
    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
      return res.status(400).json({ message: "No order items" });
    }

    const qtyByWatch = new Map();
    for (const item of items) {
      const watchId = String(item?.watch ?? "");
      const qty = item?.qty;
      if (!mongoose.isValidObjectId(watchId) || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY_PER_WATCH) {
        return res.status(400).json({ message: "Invalid order item" });
      }
      qtyByWatch.set(watchId, (qtyByWatch.get(watchId) || 0) + qty);
    }

    const address = {};
    for (const field of ["fullName", "phone", "city", "address"]) {
      const value = shippingAddress?.[field];
      if (typeof value !== "string" || !value.trim() || value.length > 200) {
        return res.status(400).json({ message: `Shipping ${field} is required` });
      }
      address[field] = value.trim();
    }

    const orderItems = [];
    for (const [watchId, qty] of qtyByWatch) {
      if (qty > MAX_QTY_PER_WATCH) {
        return res.status(400).json({ message: "Quantity limit exceeded" });
      }
      const watch = await Watch.findOneAndUpdate(
        { _id: watchId, stock: { $gte: qty } },
        { $inc: { stock: -qty } },
        { new: true }
      );
      if (!watch) {
        await releaseStock(reserved);
        return res.status(400).json({ message: "A watch in your cart is out of stock or unavailable" });
      }
      reserved.push({ watchId, qty });
      orderItems.push({ watch: watch._id, name: watch.name, brand: watch.brand, price: watch.price, qty });
    }

    const totalPrice = orderItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress: address,
      totalPrice
    });
    res.status(201).json(order);
  } catch (error) {
    await releaseStock(reserved);
    res.status(500).json({ message: "Could not place order" });
  }
});

router.get("/my", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Order not found" });
    }
    if (!ORDER_STATUSES.includes(req.body.status)) {
      return res.status(400).json({ message: "Invalid order status" });
    }
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    order.status = req.body.status;
    await order.save();
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
