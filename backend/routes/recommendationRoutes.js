const express = require('express');
const router = express.Router();
const {
  getRecommendations,
  getRecommendationById,
} = require('../controllers/recommendationController');

// GET /api/recommendations - Get all recommendations with optional filter
router.get('/', getRecommendations);

// GET /api/recommendations/:id - Get recommendation by ID
router.get('/:id', getRecommendationById);

module.exports = router;
