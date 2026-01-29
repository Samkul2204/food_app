const express = require('express');
const router = express.Router();
const { analyzeFood, getAllFoods } = require('../controllers/foodController');

// POST /api/foods/analyze-food - Analyze food by barcode
router.post('/analyze-food', analyzeFood);

// GET /api/foods - Get all foods
router.get('/', getAllFoods);

module.exports = router;
