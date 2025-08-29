const nodemailer = require("nodemailer");

function createTransporter() {
  try {
    const service = process.env.EMAIL_SERVICE || "";
    if (!service) return null;

    // SendGrid
    if (service === "sendgrid" && process.env.SENDGRID_API_KEY) {
      return nodemailer.createTransport({
        host: "smtp.sendgrid.net",
        port: 587,
        secure: false,
        auth: { user: "apikey", pass: process.env.SENDGRID_API_KEY },
      });
    }

    // Gmail or other nodemailer-supported services
    if (process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
      return nodemailer.createTransport({
        service,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASSWORD,
        },
      });
    }

    return null;
  } catch (err) {
    console.error("Email transporter init failed:", err.message);
    return null;
  }
}

async function safeSend(mailOptions) {
  const transporter = createTransporter();
  if (!transporter) {
    console.log("Email disabled or not configured. Skipping send.");
    return { success: false, skipped: true };
  }
  const info = await transporter.sendMail(mailOptions);
  return { success: true, messageId: info.messageId };
}

async function sendPaymentConfirmation(userEmail, userName, orderDetails) {
  try {
    const from =
      process.env.EMAIL_FROM ||
      process.env.EMAIL_USER ||
      "no-reply@example.com";
    const html = `
      <div style="font-family: Arial, sans-serif">
        <h2>Payment Confirmed</h2>
        <p>Hi ${userName || "Customer"}, thanks for your purchase.</p>
        <p><b>Order:</b> ${orderDetails?.orderId || "N/A"}</p>
        <p><b>Amount:</b> ${orderDetails?.amount || "N/A"}</p>
      </div>
    `;
    return await safeSend({
      from,
      to: userEmail,
      subject: "Payment Confirmation",
      html,
    });
  } catch (err) {
    console.error("sendPaymentConfirmation error:", err.message);
    return { success: false, error: err.message };
  }
}

async function sendOrderStatusUpdate(userEmail, userName, orderId, status) {
  try {
    const from =
      process.env.EMAIL_FROM ||
      process.env.EMAIL_USER ||
      "no-reply@example.com";
    const html = `
      <div style="font-family: Arial, sans-serif">
        <h2>Order Update</h2>
        <p>Order ${orderId || "N/A"} status: ${status || "updated"}</p>
      </div>
    `;
    return await safeSend({
      from,
      to: userEmail,
      subject: `Order ${orderId} ${status}`,
      html,
    });
  } catch (err) {
    console.error("sendOrderStatusUpdate error:", err.message);
    return { success: false, error: err.message };
  }
}

module.exports = { sendPaymentConfirmation, sendOrderStatusUpdate };
