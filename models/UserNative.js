const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getDB } = require("../config/db");

class User {
  constructor(userData) {
    this.name = userData.name;
    this.email = userData.email;
    this.password = userData.password;
    this.createdAt = userData.createdAt || new Date();
    this._id = userData._id; // Ensure _id is copied
  }

  // Static method to create a new user
  static async create(userData) {
    try {
      const db = getDB();
      const collection = db.collection("users");

      // Check if user already exists
      const existingUser = await collection.findOne({ email: userData.email });
      if (existingUser) {
        throw new Error("User already exists");
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(userData.password, salt);

      const newUser = {
        name: userData.name,
        email: userData.email,
        password: hashedPassword,
        createdAt: new Date(),
      };

      const result = await collection.insertOne(newUser);
      // Return a User instance with the inserted ID
      return new User({ ...newUser, _id: result.insertedId });
    } catch (error) {
      throw error;
    }
  }

  // Static method to find user by email
  static async findByEmail(email) {
    try {
      const db = getDB();
      const collection = db.collection("users");
      const userData = await collection.findOne({ email });

      // Return a User instance if user is found, otherwise null
      if (userData) {
        return new User(userData);
      }
      return null;
    } catch (error) {
      throw error;
    }
  }

  // Static method to find user by ID
  static async findById(id) {
    try {
      const db = getDB();
      const collection = db.collection("users");
      const userData = await collection.findOne({ _id: id });

      // Return a User instance if user is found, otherwise null
      if (userData) {
        return new User(userData);
      }
      return null;
    } catch (error) {
      throw error;
    }
  }

  // Instance method to match password
  async matchPassword(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
  }

  // Instance method to get signed JWT token
  getSignedJwtToken() {
    return jwt.sign(
      { id: this._id },
      process.env.JWT_SECRET || "fallback_secret",
      {
        expiresIn: process.env.JWT_EXPIRE || "30d",
      }
    );
  }
}

module.exports = User;
