# Food Health Analyzer - API Documentation

## Base URL

```
http://localhost:5000/api
```

## Authentication

This API does not require authentication for this demo version.

---

## Endpoints

### 1. Health Check

Check if the API is running.

**Endpoint:** `GET /`

**Response:**
```json
{
  "message": "Food Health Analysis API",
  "version": "1.0.0",
  "endpoints": {
    "health": "GET /",
    "analyzeFood": "POST /api/foods/analyze-food",
    "getAllFoods": "GET /api/foods",
    "getRecommendations": "GET /api/recommendations?price=100",
    "getRecommendationById": "GET /api/recommendations/:id"
  }
}
```

---

### 2. Analyze Food by Barcode

Analyze a food product based on its barcode and return health information.

**Endpoint:** `POST /api/foods/analyze-food`

**Request Body:**
```json
{
  "barcode": "8901234567890"
}
```

**Response (200 OK):**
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

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Product not found in database",
  "data": null
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Barcode is required",
  "data": null
}
```

**Health Status Examples:**
- "Healthy" - 0 unhealthy factors
- "Moderately Healthy" - 1 unhealthy factor
- "Moderately Unhealthy" - 2 unhealthy factors
- "Unhealthy" - 3+ unhealthy factors

---

### 3. Get All Foods

Get a list of all foods in the database.

**Endpoint:** `GET /api/foods`

**Response (200 OK):**
```json
{
  "success": true,
  "count": 25,
  "data": [
    {
      "id": "1",
      "barcode": "8901234567890",
      "name": "Balaji Wafers",
      "category": "Chips/Snacks",
      "manufacturer": "Balaji Snacks",
      "nutrition": {
        "fat": 25,
        "sodium": 600,
        "fiber": 1,
        "sugar": 2,
        "additives": 5
      },
      "ingredients": "Potatoes, Vegetable Oil, Salt, Spices"
    },
    ...
  ]
}
```

---

### 4. Get Recommendations

Get food recommendations with optional price filtering.

**Endpoint:** `GET /api/recommendations`

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| price | number | No | Maximum price filter (e.g., 100, 200) |

**Example 1: Get all recommendations**
```
GET /api/recommendations
```

**Example 2: Get recommendations under ₹100**
```
GET /api/recommendations?price=100
```

**Example 3: Get recommendations under ₹200**
```
GET /api/recommendations?price=200
```

**Response (200 OK):**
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
    },
    {
      "id": "2",
      "name": "Veggie Bowl",
      "price": 120,
      "source": "Inspired by Swiggy",
      "rating": 4.2,
      "category": "Bowls",
      "description": "Healthy vegetable bowl with quinoa",
      "tags": ["vegan", "healthy", "protein"]
    }
  ],
  "filters": {
    "priceFilter": null,
    "count": 35
  }
}
```

---

### 5. Get Recommendation by ID

Get details of a specific recommendation by ID.

**Endpoint:** `GET /api/recommendations/:id`

**Example:**
```
GET /api/recommendations/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Grilled Chicken Salad",
    "price": 150,
    "source": "Inspired by Zomato",
    "rating": 4.5,
    "category": "Salads",
    "description": "Fresh grilled chicken with mixed greens",
    "tags": ["healthy", "protein", "low-carb"]
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Recommendation not found",
  "data": null
}
```

---

## Health Analysis Algorithm

The health status is determined based on the following thresholds:

| Nutrient | Threshold | Unhealthy If |
|----------|-----------|--------------|
| Fat | 20g | > 20g |
| Sodium | 500mg | > 500mg |
| Fiber | 3g | < 3g |
| Sugar | 15g | > 15g |
| Additives | - | > 5 reduces rating by 1 |

### Rating Logic

1. Count unhealthy factors (fat > 20g, sodium > 500mg, fiber < 3g)
2. Base rating:
   - 0 factors → 5 stars (Healthy)
   - 1 factor → 4 stars (Moderately Healthy)
   - 2 factors → 2-3 stars (Moderately Unhealthy)
   - 3+ factors → 1-2 stars (Unhealthy)
3. Adjust rating if additives > 5 (reduce by 1 star minimum)

---

## Error Handling

All errors follow a consistent format:

```json
{
  "success": false,
  "message": "Error message description",
  "data": null
}
```

### Common HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 400 | Bad Request (missing required fields) |
| 404 | Not Found |
| 500 | Internal Server Error |

---

## Rate Limiting

Currently, there are no rate limits implemented for this demo version.

---

## CORS

The API is configured to accept requests from any origin. For production, this should be restricted to specific domains.

---

## Testing with cURL

### Analyze Food
```bash
curl -X POST http://localhost:5000/api/foods/analyze-food \
  -H "Content-Type: application/json" \
  -d '{"barcode":"8901234567890"}'
```

### Get Recommendations
```bash
curl http://localhost:5000/api/recommendations?price=100
```

### Get All Foods
```bash
curl http://localhost:5000/api/foods
```

---

## Testing with Postman

1. Import the API endpoints
2. Set base URL to `http://localhost:5000/api`
3. Add request bodies for POST requests
4. Send requests and view responses

---

## Sample Data

### Available Barcodes

The database includes 25 products with known barcodes. See `BARCODES_FOR_TESTING.md` for the complete list.

### Recommendation Sources

- Inspired by Zomato
- Inspired by Swiggy

Both sources have equal representation in the recommendation database.
