# Backend API Documentation

## 🚀 **Quick Start**

### **Development:**

```bash
npm install
npm run dev
```

### **Production Deployment:**

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete production deployment guide.

**Quick Deploy:**

```bash
# Backend → Railway
npm install -g @railway/cli
railway login
railway init
railway up

# Frontend → Vercel
npm install -g vercel
vercel
```

## Setup Instructions

### 1. Environment Variables

Create a `.env` file in the backend directory with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=your_mongodb_connection_string_here

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d

# Razorpay Configuration
RAZORPAY_KEY_ID=your_razorpay_key_id_here
RAZORPAY_KEY_SECRET=your_razorpay_key_secret_here

# CORS Configuration (optional)
CORS_ORIGIN=http://localhost:3000
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Server

```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Payment Routes

#### POST /api/payment/orders

Create a new Razorpay payment order.

**Request Body:**

```json
{
  "amount": 1000,
  "currency": "INR",
  "receipt": "order_123"
}
```

**Response:**

```json
{
  "success": true,
  "order": {
    "id": "order_xyz123",
    "amount": 100000,
    "currency": "INR",
    "receipt": "order_123",
    "status": "created"
  },
  "message": "Order created successfully"
}
```

#### GET /api/payment/orders/:orderId

Get the status of a payment order.

**Response:**

```json
{
  "success": true,
  "order": {
    "id": "order_xyz123",
    "amount": 100000,
    "currency": "INR",
    "status": "paid"
  }
}
```

#### GET /api/payment/health

Health check endpoint for the payment service.

**Response:**

```json
{
  "status": "Payment service is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Authentication Routes

#### POST /api/auth/register

User registration endpoint.

#### POST /api/auth/login

User login endpoint.

## Error Handling

The API returns appropriate HTTP status codes and error messages:

- `400` - Bad Request (validation errors)
- `401` - Unauthorized (authentication required)
- `404` - Not Found (resource not found)
- `500` - Internal Server Error (server errors)
- `503` - Service Unavailable (payment gateway unavailable)

## Security Features

- Input validation and sanitization
- Environment variable validation
- Proper error handling without exposing sensitive information
- CORS configuration
- JWT authentication

## Dependencies

- Express.js - Web framework
- Mongoose - MongoDB ODM
- Razorpay - Payment gateway
- JWT - Authentication
- bcryptjs - Password hashing
- dotenv - Environment variables
- cors - Cross-origin resource sharing

## Features

- Payment processing with Razorpay
- **Email confirmation after successful payments**
- User authentication and authorization
- Secure payment verification
- Comprehensive error handling
- **Production-ready deployment setup**

## 📚 **Documentation**

- [📧 Email Setup](./EMAIL_SETUP.md) - Configure email functionality
- [🚀 Deployment Guide](./DEPLOYMENT.md) - Production deployment instructions
- [✅ Deployment Checklist](./DEPLOYMENT_CHECKLIST.md) - Quick deployment checklist
