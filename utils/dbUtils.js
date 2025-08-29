const { getDB } = require("../config/db");

// Utility functions for common database operations
class DatabaseUtils {
  // Generic find method
  static async find(collectionName, query = {}, options = {}) {
    try {
      const db = getDB();
      const collection = db.collection(collectionName);
      return await collection.find(query, options).toArray();
    } catch (error) {
      throw error;
    }
  }

  // Generic findOne method
  static async findOne(collectionName, query = {}, options = {}) {
    try {
      const db = getDB();
      const collection = db.collection(collectionName);
      return await collection.findOne(query, options);
    } catch (error) {
      throw error;
    }
  }

  // Generic insert method
  static async insert(collectionName, document) {
    try {
      const db = getDB();
      const collection = db.collection(collectionName);
      const result = await collection.insertOne(document);
      return { ...document, _id: result.insertedId };
    } catch (error) {
      throw error;
    }
  }

  // Generic update method
  static async update(collectionName, query, update, options = {}) {
    try {
      const db = getDB();
      const collection = db.collection(collectionName);
      return await collection.updateOne(query, update, options);
    } catch (error) {
      throw error;
    }
  }

  // Generic delete method
  static async delete(collectionName, query) {
    try {
      const db = getDB();
      const collection = db.collection(collectionName);
      return await collection.deleteOne(query);
    } catch (error) {
      throw error;
    }
  }

  // Generic count method
  static async count(collectionName, query = {}) {
    try {
      const db = getDB();
      const collection = db.collection(collectionName);
      return await collection.countDocuments(query);
    } catch (error) {
      throw error;
    }
  }

  // Create indexes for better performance
  static async createIndexes(collectionName, indexes) {
    try {
      const db = getDB();
      const collection = db.collection(collectionName);
      return await collection.createIndexes(indexes);
    } catch (error) {
      throw error;
    }
  }
}

module.exports = DatabaseUtils;

