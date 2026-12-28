
const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrders,
  cancelOrder,
} = require("../controllers/orderController");

const authMiddleware = require("../middleware/authMiddleware");

// Place a new order (Login required)
router.post("/", authMiddleware, createOrder);

// Get logged-in user's orders
router.get("/", authMiddleware, getOrders);

// Cancel user's own order
router.patch("/:orderId/cancel", authMiddleware, cancelOrder);

module.exports = router;
