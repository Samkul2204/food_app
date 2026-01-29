const fs = require('fs').promises;
const path = require('path');

const RECOMMENDATIONS_FILE_PATH = path.join(__dirname, '../data/recommendations.json');

/**
 * Get recommendations with optional price filter
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getRecommendations = async (req, res, next) => {
  try {
    const { price } = req.query;

    // Read recommendations database
    const recommendationsData = await fs.readFile(RECOMMENDATIONS_FILE_PATH, 'utf8');
    let recommendations = JSON.parse(recommendationsData);

    // Apply price filter if provided
    if (price) {
      const priceLimit = parseInt(price, 10);
      if (!isNaN(priceLimit)) {
        recommendations = recommendations.filter((rec) => rec.price <= priceLimit);
      }
    }

    // Sort by rating (highest first)
    recommendations.sort((a, b) => b.rating - a.rating);

    res.status(200).json({
      success: true,
      data: recommendations,
      filters: {
        priceFilter: price ? parseInt(price, 10) : null,
        count: recommendations.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get recommendation by ID
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getRecommendationById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const recommendationsData = await fs.readFile(RECOMMENDATIONS_FILE_PATH, 'utf8');
    const recommendations = JSON.parse(recommendationsData);

    const recommendation = recommendations.find((rec) => rec.id === id);

    if (!recommendation) {
      return res.status(404).json({
        success: false,
        message: 'Recommendation not found',
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      data: recommendation,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRecommendations,
  getRecommendationById,
};
