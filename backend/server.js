require('dotenv').config();
const express = require('express');
const cors = require('cors');
const foodRoutes = require('./routes/foodRoutes');
const recommendationRoutes = require('./routes/recommendationRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Health check route
app.get('/', (req, res) => {
  res.json({
    message: 'Food Health Analysis API',
    version: '1.0.0',
    endpoints: {
      health: 'GET /',
      analyzeFood: 'POST /api/foods/analyze-food',
      getAllFoods: 'GET /api/foods',
      getRecommendations: 'GET /api/recommendations?price=100',
      getRecommendationById: 'GET /api/recommendations/:id',
    },
  });
});

// API Routes
app.use('/api/foods', foodRoutes);
app.use('/api/recommendations', recommendationRoutes);

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    data: null,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}`);
});

module.exports = app;
