const fs = require('fs').promises;
const path = require('path');
const { analyzeHealth } = require('../utils/healthAnalyzer');

const FOODS_FILE_PATH = path.join(__dirname, '../data/foods.json');

/**
 * Analyze food product by barcode
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const analyzeFood = async (req, res, next) => {
  try {
    const { barcode } = req.body;

    if (!barcode) {
      return res.status(400).json({
        success: false,
        message: 'Barcode is required',
        data: null,
      });
    }

    // Read foods database
    const foodsData = await fs.readFile(FOODS_FILE_PATH, 'utf8');
    const foods = JSON.parse(foodsData);

    // Find product by barcode
    const product = foods.find((food) => food.barcode === barcode);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found in database',
        data: null,
      });
    }

    // Analyze health
    const healthAnalysis = analyzeHealth(product.nutrition);

    // Return result
    res.status(200).json({
      success: true,
      data: {
        productId: product.id,
        productName: product.name,
        barcode: product.barcode,
        category: product.category,
        manufacturer: product.manufacturer,
        healthyStatus: healthAnalysis.healthyStatus,
        rating: healthAnalysis.rating,
        nutrition: product.nutrition,
        message: healthAnalysis.message,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all foods (for reference)
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getAllFoods = async (req, res, next) => {
  try {
    const foodsData = await fs.readFile(FOODS_FILE_PATH, 'utf8');
    const foods = JSON.parse(foodsData);

    res.status(200).json({
      success: true,
      count: foods.length,
      data: foods,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  analyzeFood,
  getAllFoods,
};
