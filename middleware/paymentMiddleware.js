// Payment validation middleware
const validatePaymentRequest = (req, res, next) => {
  const { amount, currency, receipt } = req.body;

  // Check if amount exists and is valid
  if (!amount || typeof amount !== "number" || amount <= 0) {
    return res.status(400).json({
      error: "Amount is required and must be a positive number",
    });
  }

  // Validate currency (optional, defaults to INR)
  if (currency && typeof currency !== "string") {
    return res.status(400).json({
      error: "Currency must be a string",
    });
  }

  // Validate receipt (optional)
  if (receipt && typeof receipt !== "string") {
    return res.status(400).json({
      error: "Receipt must be a string",
    });
  }

  next();
};

module.exports = {
  validatePaymentRequest,
};

