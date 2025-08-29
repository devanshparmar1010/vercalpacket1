const Razorpay = require("razorpay");
require("dotenv").config();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_B0ltWrdDwTjibk",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "eTXvuvozD6ZxYibXlrhDpBVd",
});

exports.createRazorpayOrder = async (req, res) => {
  try {
    const { amount, currency = "INR", receipt } = req.body;

    // Additional validation (redundant but safe)
    if (!amount || typeof amount !== "number" || amount <= 0) {
      return res.status(400).json({
        error: "Amount is required and must be a positive number",
        received: { amount, type: typeof amount },
      });
    }

    // Validate currency format
    if (currency && !/^[A-Z]{3}$/.test(currency)) {
      return res.status(400).json({
        error:
          "Currency must be a valid 3-letter ISO currency code (e.g., INR, USD, EUR)",
      });
    }

    const options = {
      amount: Math.round(amount * 100), // amount in the smallest currency unit, ensure it's an integer
      currency: currency.toUpperCase(),
      receipt:
        receipt ||
        `rcptid_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    };

    console.log(`Creating Razorpay order: ${JSON.stringify(options)}`);

    const order = await razorpay.orders.create(options);

    console.log(`Razorpay order created successfully: ${order.id}`);

    res.status(201).json({
      success: true,
      order,
      message: "Order created successfully",
    });
  } catch (error) {
    console.error("Error creating Razorpay order:", error);

    // Handle specific Razorpay errors
    if (error.error && error.error.description) {
      return res.status(400).json({
        error: "Payment gateway error",
        details: error.error.description,
        code: error.error.code,
      });
    }

    // Handle network or server errors
    if (error.code === "ENOTFOUND" || error.code === "ECONNREFUSED") {
      return res.status(503).json({
        error: "Payment service temporarily unavailable",
        message: "Unable to connect to payment gateway",
      });
    }

    res.status(500).json({
      error: "Internal server error",
      message: "Failed to create payment order",
    });
  }
};

// Get payment order status
exports.getOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;

    if (!orderId) {
      return res.status(400).json({ error: "Order ID is required" });
    }

    const order = await razorpay.orders.fetch(orderId);

    res.json({
      success: true,
      order,
    });
  } catch (error) {
    console.error("Error fetching order status:", error);

    if (error.error && error.error.description) {
      return res.status(404).json({
        error: "Order not found",
        details: error.error.description,
      });
    }

    res.status(500).json({
      error: "Internal server error",
      message: "Failed to fetch order status",
    });
  }
};
