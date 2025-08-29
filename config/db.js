const { MongoClient } = require("mongodb");

// Prefer standard env var name; fallback to legacy; default to local for dev
const MONGO_URI =
  process.env.MONGODB_URI ||
  process.env.MONGO_URI ||
  "mongodb://127.0.0.1:27017/roar";

let db = null;
let client = null;

const connectDB = async () => {
  try {
    client = new MongoClient(MONGO_URI);
    await client.connect();

    const dbName = process.env.MONGODB_DB_NAME;
    db = dbName ? client.db(dbName) : client.db();

    console.log("MongoDB connected successfully");

    await db.command({ ping: 1 });
    console.log("Database connection test successful");

    return db;
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

const getDB = () => {
  if (!db) {
    throw new Error("Database not connected. Call connectDB() first.");
  }
  return db;
};

module.exports = { connectDB, getDB };
