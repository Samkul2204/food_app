# Food Health Analysis - Backend API

Node.js/Express backend for the Food Health Analysis Application.

## Features

- Food product analysis by barcode
- Health status calculation based on nutritional data
- Recommendation system with price filtering
- RESTful API architecture
- JSON file-based storage

## Health Analysis Logic

The health determination algorithm follows these rules:

1. **Fat Content**: > 20g → unhealthy factor
2. **Sodium Content**: > 500mg → unhealthy factor
3. **Fiber Content**: < 3g → unhealthy factor
4. **Sugar Content**: > 15g → affects rating
5. **Additives**: More additives → lower rating (up to 1 star reduction)

### Rating System

- 0 unhealthy factors → Healthy (5 stars)
- 1 unhealthy factor → Moderately Healthy (4 stars)
- 2 unhealthy factors → Moderately Unhealthy (2-3 stars)
- 3+ unhealthy factors → Unhealthy (1-2 stars)

## Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Validate data files:
```bash
npm run seed
```

## Running the Server

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### 1. Health Check
```
GET /
```

Response:
```json
{
  "message": "Food Health Analysis API",
  "version": "1.0.0",
  "endpoints": { ... }
}
```

### 2. Analyze Food by Barcode
```
POST /api/foods/analyze-food
```

Request Body:
```json
{
  "barcode": "8901234567890"
}
```

Response (200 OK):
```json
{
  "success": true,
  "data": {
    "productId": "1",
    "productName": "Balaji Wafers",
    "barcode": "8901234567890",
    "category": "Chips/Snacks",
    "manufacturer": "Balaji Snacks",
    "healthyStatus": "Unhealthy",
    "rating": 2,
    "nutrition": {
      "fat": 25,
      "sodium": 600,
      "fiber": 1,
      "sugar": 2,
      "additives": 5
    },
    "message": "This product has high fat content (25g), high sodium content (600mg), low fiber content (1g)"
  }
}
```

Response (404 Not Found):
```json
{
  "success": false,
  "message": "Product not found in database",
  "data": null
}
```

### 3. Get All Foods
```
GET /api/foods
```

Response:
```json
{
  "success": true,
  "count": 25,
  "data": [...]
}
```

### 4. Get Recommendations
```
GET /api/recommendations?price=100
```

Query Parameters:
- `price` (optional): Filter by maximum price (100, 200, etc.)

Response:
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Grilled Chicken Salad",
      "price": 150,
      "source": "Inspired by Zomato",
      "rating": 4.5,
      "category": "Salads",
      "description": "Fresh grilled chicken with mixed greens",
      "tags": ["healthy", "protein", "low-carb"]
    }
  ],
  "filters": {
    "priceFilter": 100,
    "count": 1
  }
}
```

### 5. Get Recommendation by ID
```
GET /api/recommendations/:id
```

Response:
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Grilled Chicken Salad",
    ...
  }
}
```

## Sample Barcodes

Here are some sample barcodes you can use for testing:

| Barcode | Product Name | Health Status |
|---------|-------------|---------------|
| 8901234567890 | Balaji Wafers | Unhealthy |
| 8906789012345 | Amul Milk | Healthy |
| 8904567890123 | Britannia Digestive Biscuits | Moderately Healthy |
| 8907890123456 | Minute Maid Orange Juice | Moderately Healthy |
| 8902345678901 | Lay's Classic Salted | Unhealthy |

## Database Structure

### Foods (foods.json)
```json
{
  "id": "unique-id",
  "barcode": "8901234567890",
  "name": "Product Name",
  "category": "Category",
  "manufacturer": "Manufacturer",
  "nutrition": {
    "fat": 25,
    "sodium": 600,
    "fiber": 1,
    "sugar": 2,
    "additives": 5
  },
  "ingredients": "Ingredients list"
}
```

### Recommendations (recommendations.json)
```json
{
  "id": "unique-id",
  "name": "Dish Name",
  "price": 150,
  "source": "Inspired by Zomato",
  "rating": 4.5,
  "category": "Category",
  "description": "Description",
  "tags": ["tag1", "tag2"]
}
```

## Project Structure

```
backend/
├── server.js              # Main server entry point
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables
├── routes/
│   ├── foodRoutes.js      # Food API routes
│   └── recommendationRoutes.js  # Recommendation API routes
├── controllers/
│   ├── foodController.js  # Food business logic
│   └── recommendationController.js  # Recommendation business logic
├── data/
│   ├── foods.json         # Food database
│   ├── recommendations.json  # Recommendations database
│   └── seedData.js        # Data validation script
├── middleware/
│   └── errorHandler.js   # Error handling middleware
└── utils/
    ├── healthAnalyzer.js  # Health analysis logic
    └── constants.js       # Constants and thresholds
```

## Environment Variables

Create a `.env` file in the backend directory:

```
PORT=5000
NODE_ENV=development
```

## CORS Configuration

The server is configured to accept requests from any origin using CORS. For production, you should update the CORS configuration to accept only specific domains.

## Error Handling

All errors are caught and returned in a consistent format:

```json
{
  "success": false,
  "message": "Error message",
  "data": null
}
```

## Testing

You can test the API using:

1. **cURL**:
```bash
curl -X POST http://localhost:5000/api/foods/analyze-food \
  -H "Content-Type: application/json" \
  -d '{"barcode":"8901234567890"}'
```

2. **Postman**:
   - Import the API endpoints
   - Set base URL to `http://localhost:5000`

3. **Browser**:
   - Visit `http://localhost:5000` for health check
   - Use the frontend application for full testing
