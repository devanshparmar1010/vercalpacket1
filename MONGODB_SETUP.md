# MongoDB Setup Guide

## Overview

This project has been updated to use the native MongoDB driver instead of Mongoose. The configuration is set up to connect to your MongoDB Atlas cluster.

## Connection String

Your MongoDB connection string is configured in `config/db.js`:

```
mongodb+srv://devanshparmar1010:<db_password>@cluster0.hsixnjj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
```

## Setup Instructions

### 1. Replace Database Password

In the file `backend/config/db.js`, replace `<db_password>` with your actual MongoDB password:

```javascript
const MONGO_URI =
  "mongodb+srv://devanshparmar1010:YOUR_ACTUAL_PASSWORD@cluster0.hsixnjj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
```

### 2. Environment Variables (Optional)

For better security, you can create a `.env` file in the backend directory with:

```
MONGO_URI=mongodb+srv://devanshparmar1010:YOUR_ACTUAL_PASSWORD@cluster0.hsixnjj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=your_secure_jwt_secret_here
JWT_EXPIRE=30d
PORT=5000
NODE_ENV=development
```

Then update `config/db.js` to use:

```javascript
const MONGO_URI = process.env.MONGO_URI || "your_connection_string_here";
```

### 3. Test the Connection

Start your server:

```bash
cd backend
npm run dev
```

You should see:

```
MongoDB Connected: [cluster description]
Database connection test successful
Server running in development mode on port 5000
```

## Database Structure

### Collections

- `users` - User accounts and authentication data

### User Document Structure

```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date
}
```

## Usage Examples

### In Controllers

```javascript
const User = require("../models/UserNative");

// Create user
const user = await User.create({
  name: "John Doe",
  email: "john@example.com",
  password: "password123",
});

// Find user by email
const user = await User.findByEmail("john@example.com");
```

### Using Database Utils

```javascript
const DatabaseUtils = require("../utils/dbUtils");

// Find all documents
const users = await DatabaseUtils.find("users");

// Find one document
const user = await DatabaseUtils.findOne("users", {
  email: "john@example.com",
});

// Insert document
const newUser = await DatabaseUtils.insert("users", userData);

// Update document
await DatabaseUtils.update(
  "users",
  { email: "john@example.com" },
  { $set: { name: "Jane Doe" } }
);
```

## Security Notes

1. Never commit your actual database password to version control
2. Use environment variables for sensitive information
3. Ensure your MongoDB Atlas cluster has proper network access restrictions
4. Use strong JWT secrets in production

## Troubleshooting

### Connection Issues

- Verify your IP address is whitelisted in MongoDB Atlas
- Check that your username and password are correct
- Ensure your cluster is running and accessible

### Authentication Errors

- Verify the database user has the correct permissions
- Check that the database name in the connection string is correct

## Migration from Mongoose

If you were previously using Mongoose models, they have been replaced with native MongoDB equivalents:

- `User.js` → `UserNative.js`
- Mongoose schemas → Plain JavaScript objects
- Mongoose methods → Static class methods

