const express = require("express");
const router = express.Router();
const {
  createRazorpayOrder,
  getOrderStatus,
} = require("../controllers/payment");
const { validatePaymentRequest } = require("../middleware/paymentMiddleware");

// Create Razorpay order
router.post("/orders", validatePaymentRequest, createRazorpayOrder);

// Get order status
router.get("/orders/:orderId", getOrderStatus);

// Health check endpoint for payment service
router.get("/health", (req, res) => {
  res.status(200).json({
    status: "Payment service is running",
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
