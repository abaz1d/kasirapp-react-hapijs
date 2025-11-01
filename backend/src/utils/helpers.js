const fs = require("fs").promises;

class Utils {
  /**
   * Generate the next ID for a collection
   * @param {Array} collection - Array of objects with id property
   * @returns {number} Next available ID
   */
  static getNextId(collection) {
    if (!Array.isArray(collection) || collection.length === 0) {
      return 1;
    }
    return Math.max(...collection.map((item) => item.id || 0)) + 1;
  }

  /**
   * Format response with standard structure
   * @param {*} data - Response data
   * @param {string} message - Response message
   * @param {number} status - HTTP status code
   * @returns {Object} Formatted response
   */
  static formatResponse(data, message = "Success", status = 200) {
    return {
      status,
      message,
      data,
    };
  }

  /**
   * Calculate total price for cart items
   * @param {Array} items - Array of items with price and quantity
   * @returns {number} Total price
   */
  static calculateTotalPrice(items) {
    return items.reduce((total, item) => {
      const price = item.harga || item.product?.harga || 0;
      const quantity = item.jumlah || 1;
      return total + price * quantity;
    }, 0);
  }

  /**
   * Validate if file exists
   * @param {string} filePath - Path to file
   * @returns {boolean} True if file exists
   */
  static async fileExists(filePath) {
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Generate timestamp string
   * @returns {string} ISO timestamp
   */
  static getTimestamp() {
    return new Date().toISOString();
  }

  /**
   * Filter objects by property value
   * @param {Array} collection - Array to filter
   * @param {string} property - Property to filter by
   * @param {*} value - Value to match
   * @returns {Array} Filtered array
   */
  static filterBy(collection, property, value) {
    return collection.filter((item) => item[property] === value);
  }

  /**
   * Find object by ID
   * @param {Array} collection - Array to search
   * @param {number} id - ID to find
   * @returns {Object|null} Found object or null
   */
  static findById(collection, id) {
    return collection.find((item) => item.id === parseInt(id)) || null;
  }
}

module.exports = Utils;
