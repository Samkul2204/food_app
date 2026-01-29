# API Documentation

This document describes the API structure and data models used in the Product Analyzer app.

## Overview

Currently, the app uses mock data stored locally. This documentation provides the structure needed for integrating with real APIs in the future.

## Data Models

### Product Model

```javascript
{
  key: string,              // Unique identifier
  name: string,             // Product name
  category: string,         // Product category
  healthScore: number,      // Health rating (0-10)
  popularityScore: number,  // Popularity rating (0-10)
  overallRating: number,    // Overall rating (0-10)
  nutritionInfo: {
    calories: number,
    fat: string,
    carbs: string,
    protein: string,
    sodium: string
  },
  pros: string[],          // Array of positive aspects
  cons: string[]           // Array of negative aspects
}
```

### Alternative Product Model

```javascript
{
  name: string,            // Alternative product name
  healthScore: number,     // Health rating (0-10)
  reason: string,          // Why this is a better alternative
  price: string,           // Price range (e.g., "₹150-200")
  availability: string     // Where to buy
}
```

### Dish Model

```javascript
{
  name: string,            // Dish name
  restaurant: string,      // Restaurant name
  description: string,     // Dish description
  priceRange: string,      // Price range (e.g., "₹80-150")
  rating: number,          // Dish rating (0-5)
  image: string,           // Emoji or image URL
  complement: string       // How it pairs with the product
}
```

## Service Functions

### Product Analysis

```javascript
analyzeProductImage(imageUri: string): Promise<Product>
```

Analyzes a product image and returns product information.

**Parameters:**
- `imageUri` (string): URI of the product image

**Returns:**
- Promise resolving to Product object

**Example:**
```javascript
const product = await analyzeProductImage('file:///path/to/image.jpg');
console.log(product.name); // "Balaji Wafers"
```

### Fetch Alternatives

```javascript
fetchAlternatives(productKey: string): Promise<Alternative[]>
```

Fetches healthier alternatives for a given product.

**Parameters:**
- `productKey` (string): Product identifier

**Returns:**
- Promise resolving to array of Alternative objects

**Example:**
```javascript
const alternatives = await fetchAlternatives('balaji-snacks');
console.log(alternatives[0].name); // "Roasted Makhana (Fox Nuts)"
```

### Fetch Dish Suggestions

```javascript
fetchDishSuggestions(productKey: string): Promise<DishSuggestions>
```

Fetches dish suggestions from food delivery platforms.

**Parameters:**
- `productKey` (string): Product identifier

**Returns:**
- Promise resolving to object with `zomato` and `swiggy` arrays

**Example:**
```javascript
const dishes = await fetchDishSuggestions('balaji-snacks');
console.log(dishes.zomato.length); // 4
console.log(dishes.swiggy.length); // 5
```

## Integration Guidelines

### Integrating Real APIs

#### 1. Product Recognition API

For real product recognition, integrate with image recognition services:

**Google Cloud Vision API**

```javascript
import vision from '@google-cloud/vision';

const analyzeProductImage = async (imageUri) => {
  const client = new vision.ImageAnnotatorClient();
  const [result] = await client.labelDetection(imageUri);
  const labels = result.labelAnnotations;
  
  // Process labels to identify product
  const productName = labels[0].description;
  
  // Fetch product details from your database
  const productDetails = await fetchProductDetails(productName);
  
  return productDetails;
};
```

**Alternative: Custom ML Model**

```javascript
import * as tf from '@tensorflow/tfjs';

const analyzeProductImage = async (imageUri) => {
  // Load your trained model
  const model = await tf.loadLayersModel('model.json');
  
  // Preprocess image
  const imageTensor = await imageToTensor(imageUri);
  
  // Predict
  const prediction = model.predict(imageTensor);
  
  // Get product from prediction
  return mapPredictionToProduct(prediction);
};
```

#### 2. Nutritional Data API

**Nutritionix API**

```javascript
const NUTRITIONIX_APP_ID = 'your-app-id';
const NUTRITIONIX_API_KEY = 'your-api-key';
const NUTRITIONIX_BASE_URL = 'https://trackapi.nutritionix.com/v2';

const fetchNutritionalData = async (productName) => {
  const response = await fetch(
    `${NUTRITIONIX_BASE_URL}/search/instant?query=${productName}`,
    {
      headers: {
        'x-app-id': NUTRITIONIX_APP_ID,
        'x-app-key': NUTRITIONIX_API_KEY,
      },
    }
  );
  
  const data = await response.json();
  return formatNutritionalData(data);
};
```

#### 3. Zomato API Integration

```javascript
const ZOMATO_API_KEY = 'your-api-key';
const ZOMATO_BASE_URL = 'https://developers.zomato.com/api/v2.1';

const fetchZomatoDishes = async (category, location) => {
  // Search for restaurants
  const response = await fetch(
    `${ZOMATO_BASE_URL}/search?entity_type=city&q=${category}&count=10`,
    {
      headers: {
        'user-key': ZOMATO_API_KEY,
      },
    }
  );
  
  const data = await response.json();
  
  // Format dishes
  return data.restaurants.map(restaurant => ({
    name: restaurant.restaurant.name,
    restaurant: restaurant.restaurant.location.locality,
    description: restaurant.restaurant.cuisines,
    priceRange: `₹${restaurant.restaurant.average_cost_for_two}`,
    rating: restaurant.restaurant.user_rating.aggregate_rating,
    image: restaurant.restaurant.featured_image,
  }));
};
```

#### 4. Swiggy Integration (Web Scraping)

Since Swiggy doesn't have a public API, you might need to:

1. **Partner with Swiggy** for official API access
2. **Use web scraping** (check terms of service first)
3. **Use third-party aggregators**

Example using a hypothetical endpoint:

```javascript
const fetchSwiggyDishes = async (query) => {
  // This is a mock example - Swiggy doesn't have a public API
  const response = await fetch(
    `https://your-backend.com/api/swiggy/search?q=${query}`
  );
  
  const data = await response.json();
  return formatSwiggyDishes(data);
};
```

### Setting Up Backend Proxy

For production, create a backend proxy to:
- Secure API keys
- Cache responses
- Rate limit requests
- Aggregate multiple APIs

**Example Express.js Backend:**

```javascript
const express = require('express');
const app = express();

app.get('/api/analyze', async (req, res) => {
  const { imageUrl } = req.query;
  
  try {
    // Call multiple APIs
    const [product, nutrition, alternatives] = await Promise.all([
      recognizeProduct(imageUrl),
      getNutritionData(product.name),
      getAlternatives(product.category),
    ]);
    
    res.json({
      product,
      nutrition,
      alternatives,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/dishes', async (req, res) => {
  const { category } = req.query;
  
  try {
    const [zomato, swiggy] = await Promise.all([
      fetchZomatoDishes(category),
      fetchSwiggyDishes(category),
    ]);
    
    res.json({ zomato, swiggy });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000);
```

### Updating the Mobile App

To use real APIs, update `src/services/productService.js`:

```javascript
const API_BASE_URL = 'https://your-backend.com/api';

export const analyzeProductImage = async (imageUri) => {
  // Upload image
  const formData = new FormData();
  formData.append('image', {
    uri: imageUri,
    type: 'image/jpeg',
    name: 'product.jpg',
  });
  
  const response = await fetch(`${API_BASE_URL}/analyze`, {
    method: 'POST',
    body: formData,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  
  return response.json();
};

export const fetchDishSuggestions = async (productKey) => {
  const response = await fetch(
    `${API_BASE_URL}/dishes?category=${productKey}`
  );
  
  return response.json();
};
```

## Error Handling

Always implement proper error handling:

```javascript
export const analyzeProductImage = async (imageUri) => {
  try {
    const response = await fetch(`${API_BASE_URL}/analyze`, {
      method: 'POST',
      body: createFormData(imageUri),
    });
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Product analysis failed:', error);
    
    // Fallback to mock data
    if (__DEV__) {
      return getMockProductData();
    }
    
    throw error;
  }
};
```

## Rate Limiting

Implement rate limiting to prevent API abuse:

```javascript
class RateLimiter {
  constructor(maxRequests, timeWindow) {
    this.maxRequests = maxRequests;
    this.timeWindow = timeWindow;
    this.requests = [];
  }
  
  async executeRequest(requestFn) {
    const now = Date.now();
    this.requests = this.requests.filter(
      time => now - time < this.timeWindow
    );
    
    if (this.requests.length >= this.maxRequests) {
      throw new Error('Rate limit exceeded. Please try again later.');
    }
    
    this.requests.push(now);
    return await requestFn();
  }
}

const limiter = new RateLimiter(10, 60000); // 10 requests per minute

export const analyzeProductImage = async (imageUri) => {
  return limiter.executeRequest(async () => {
    // API call here
  });
};
```

## Caching

Implement caching to improve performance:

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

const CACHE_EXPIRY = 24 * 60 * 60 * 1000; // 24 hours

const getCachedData = async (key) => {
  try {
    const cached = await AsyncStorage.getItem(key);
    if (!cached) return null;
    
    const { data, timestamp } = JSON.parse(cached);
    
    if (Date.now() - timestamp > CACHE_EXPIRY) {
      await AsyncStorage.removeItem(key);
      return null;
    }
    
    return data;
  } catch (error) {
    return null;
  }
};

const setCachedData = async (key, data) => {
  try {
    await AsyncStorage.setItem(
      key,
      JSON.stringify({
        data,
        timestamp: Date.now(),
      })
    );
  } catch (error) {
    console.error('Cache write failed:', error);
  }
};

export const fetchDishSuggestions = async (productKey) => {
  const cacheKey = `dishes_${productKey}`;
  
  // Try cache first
  const cached = await getCachedData(cacheKey);
  if (cached) return cached;
  
  // Fetch from API
  const response = await fetch(`${API_BASE_URL}/dishes?category=${productKey}`);
  const data = await response.json();
  
  // Cache the result
  await setCachedData(cacheKey, data);
  
  return data;
};
```

## Environment Variables

Use environment variables for API keys:

1. Install dotenv:
   ```bash
   npm install react-native-dotenv
   ```

2. Create `.env` file:
   ```
   ZOMATO_API_KEY=your_key_here
   NUTRITIONIX_APP_ID=your_app_id
   NUTRITIONIX_API_KEY=your_key_here
   API_BASE_URL=https://your-backend.com/api
   ```

3. Use in code:
   ```javascript
   import { ZOMATO_API_KEY, API_BASE_URL } from '@env';
   
   const response = await fetch(`${API_BASE_URL}/dishes`, {
     headers: {
       'x-api-key': ZOMATO_API_KEY,
     },
   });
   ```

## Testing

Test API integrations:

```javascript
import { analyzeProductImage } from '../services/productService';

describe('Product Service', () => {
  it('should analyze product image', async () => {
    const mockImageUri = 'test://image.jpg';
    const result = await analyzeProductImage(mockImageUri);
    
    expect(result).toHaveProperty('name');
    expect(result).toHaveProperty('healthScore');
    expect(result.healthScore).toBeGreaterThanOrEqual(0);
    expect(result.healthScore).toBeLessThanOrEqual(10);
  });
});
```

## Security Best Practices

1. **Never expose API keys in client code**
2. **Use HTTPS for all API calls**
3. **Implement authentication for your backend**
4. **Validate and sanitize all inputs**
5. **Use rate limiting**
6. **Implement proper CORS policies**
7. **Log API errors for monitoring**

---

For questions or contributions to the API integration, please refer to the main README.md or open an issue.
