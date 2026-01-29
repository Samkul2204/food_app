# Food Health Analyzer 🍎📱

A complete full-stack mobile application for analyzing food health using barcode scanning and providing personalized recommendations.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Platform](https://img.shields.io/badge/platform-React%20Native-lightblue)
![Backend](https://img.shields.io/badge/backend-Node%2FExpress-green)

## 🌟 Features

### Frontend (React Native + Expo)
- 📸 **Barcode Scanner**: Real-time camera-based barcode detection
- 🖼️ **Image Upload**: Upload product images from gallery or camera
- 💚 **Health Analysis**: Instant health ratings with emoji indicators
- ⭐ **Star Ratings**: 1-5 star rating system based on nutrition
- 🍽️ **Recommendations**: Discover healthy dishes from Zomato & Swiggy
- 💰 **Price Filtering**: Filter recommendations by price (₹100, ₹200)
- 🎨 **Pastel Theme**: Beautiful, modern UI with cute design
- 📱 **Cross-Platform**: Works on Android, iOS, and Web

### Backend (Node.js + Express)
- 🔍 **Food Analysis**: Analyze products by barcode
- 📊 **Health Algorithm**: Calculate health status based on nutrition
- 🍲 **Recommendations API**: Get filtered dish recommendations
- 💾 **JSON Storage**: Simple file-based database
- 🛡️ **CORS Enabled**: Ready for frontend integration
- 📝 **RESTful API**: Clean, documented endpoints

## 🏗️ Architecture

```
┌─────────────────┐         API Calls         ┌─────────────────┐
│   React Native  │ ◄──────────────────────► │   Express API    │
│   Mobile App    │                          │   (Port 5000)    │
└─────────────────┘                          └─────────────────┘
       │                                           │
       │                                           │
    Expo                                       JSON Files
  (Camera,                                   (Foods,
   Gallery,                                   Recommendations)
   Image Picker)
```

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo Go app (for mobile testing)

## 🚀 Quick Start

### 1. Clone and Install

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ..
npm install
```

### 2. Start Backend Server

```bash
cd backend
npm start
```

Backend will run on `http://localhost:5000`

### 3. Start Frontend App

```bash
npm start
```

Press `a` for Android or `i` for iOS

### 4. Test the App

1. On home screen, tap **"Scan Barcode"**
2. Use a sample barcode: `8901234567890` (Balaji Wafers)
3. View health analysis and recommendations

## 📱 Screens

### 1. Home Screen
- Two main options: Scan Barcode or Upload Image
- Clean, welcoming design
- Step-by-step guide

### 2. Barcode Scanner
- Real-time camera feed
- Auto-detects barcodes
- Visual scan area indicators

### 3. Results Screen
**Results Tab:**
- Product information card
- Health status with emoji
- Star rating
- Nutritional values
- Health message

**Recommendations Tab:**
- List of healthy dishes
- Price filter buttons
- Source badges (Zomato/Swiggy)
- Dish details and ratings

## 🔧 Configuration

### Backend Configuration

Edit `backend/.env`:
```env
PORT=5000
NODE_ENV=development
```

### Frontend Configuration

Edit `src/services/api.js` for production API URL:

```javascript
const API_BASE_URL = 'http://your-server.com:5000/api';
```

**Note**: For device testing, use your computer's IP address:
```javascript
const API_BASE_URL = 'http://192.168.1.X:5000/api';
```

## 📊 Health Analysis Algorithm

The health status is determined by analyzing nutrition values:

### Thresholds
| Nutrient | Healthy Limit | Unhealthy If |
|----------|--------------|--------------|
| Fat | ≤ 20g | > 20g |
| Sodium | ≤ 500mg | > 500mg |
| Fiber | ≥ 3g | < 3g |
| Sugar | ≤ 15g | > 15g |

### Rating System
- **0 unhealthy factors** → 😊 Healthy (5 stars)
- **1 unhealthy factor** → 😊 Moderately Healthy (4 stars)
- **2 unhealthy factors** → 😐 Moderately Unhealthy (2-3 stars)
- **3+ unhealthy factors** → 😟 Unhealthy (1-2 stars)
- **> 5 additives** → Reduce rating by 1 star

## 📁 Project Structure

```
food-health-analyzer/
├── backend/                    # Node.js/Express API
│   ├── server.js               # Main server
│   ├── package.json
│   ├── .env
│   ├── routes/                 # API routes
│   ├── controllers/            # Business logic
│   ├── data/                   # JSON databases
│   │   ├── foods.json          # 25+ products
│   │   └── recommendations.json # 35+ dishes
│   ├── middleware/             # Error handling
│   └── utils/                  # Helpers
│       └── healthAnalyzer.js   # Health algorithm
├── src/                        # React Native frontend
│   ├── components/             # UI components
│   ├── screens/                # App screens
│   ├── services/               # API services
│   ├── styles/                 # Theme & styles
│   ├── utils/                  # Utilities
│   └── data/                   # Mock data
├── App.js                      # Root component
├── package.json                # Frontend deps
└── app.json                    # Expo config
```

## 🧪 Sample Barcodes

Here are some barcodes available in the database:

### Healthy Products
- `8906789012345` - Amul Milk ⭐⭐⭐⭐⭐
- `8908901234567` - Real Fruit Juice ⭐⭐⭐⭐⭐

### Unhealthy Products
- `8901234567890` - Balaji Wafers ⭐⭐
- `8902345678901` - Lay's Classic Salted ⭐
- `8909012345678` - Maggi Noodles ⭐

See [BARCODES_FOR_TESTING.md](BARCODES_FOR_TESTING.md) for complete list.

## 📖 API Documentation

Complete API documentation is available in [API_DOCUMENTATION.md](API_DOCUMENTATION.md).

### Main Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/foods/analyze-food` | Analyze food by barcode |
| GET | `/api/foods` | Get all foods |
| GET | `/api/recommendations` | Get recommendations |
| GET | `/api/recommendations/:id` | Get recommendation by ID |

### Example Request

```bash
curl -X POST http://localhost:5000/api/foods/analyze-food \
  -H "Content-Type: application/json" \
  -d '{"barcode":"8901234567890"}'
```

### Example Response

```json
{
  "success": true,
  "data": {
    "productName": "Balaji Wafers",
    "healthyStatus": "Unhealthy",
    "rating": 2,
    "nutrition": {
      "fat": 25,
      "sodium": 600,
      "fiber": 1,
      "additives": 5
    }
  }
}
```

## 🎨 UI Features

### Pastel Color Theme
- Soft, pleasant colors
- Good contrast for accessibility
- Consistent design language

### Emoji Indicators
- 😊 Healthy
- 😐 Moderately Healthy/Unhealthy
- 😟 Unhealthy

### Gradient Cards
- Beautiful gradient backgrounds
- Shadow effects
- Rounded corners

## 📦 Dependencies

### Frontend
```json
{
  "expo": "~54.0.32",
  "react-native": "0.81.5",
  "@react-navigation/native": "^7.1.28",
  "@react-navigation/native-stack": "^7.11.0",
  "@react-navigation/bottom-tabs": "^7.2.1",
  "expo-camera": "~16.0.7",
  "expo-image-picker": "^17.0.10",
  "axios": "^1.6.7"
}
```

### Backend
```json
{
  "express": "^4.18.2",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1"
}
```

## 🔐 Permissions

### Android
- Camera access for barcode scanning
- Storage access for image gallery

### iOS
- Camera access
- Photo library access

Permissions are configured in `app.json`.

## 🐛 Troubleshooting

### Backend Issues

**Server not starting:**
```bash
# Check if port 5000 is in use
lsof -i :5000

# Kill process
kill -9 <PID>
```

**Database errors:**
```bash
cd backend
npm run seed  # Validate data files
```

### Frontend Issues

**Camera not working:**
- Check device permissions
- Restart Expo app
- Try on different device/simulator

**API connection failed:**
- Verify backend is running on port 5000
- Check API URL in `src/services/api.js`
- Use IP address instead of localhost for device testing

**Barcode not scanning:**
- Ensure good lighting
- Hold device steady
- Try different barcode formats
- Use sample barcodes from list

## 🚢 Deployment

### Backend (Production)

```bash
# Set environment variables
export NODE_ENV=production
export PORT=5000

# Start with PM2 (recommended)
pm2 start backend/server.js --name food-api

# Or with node
cd backend && npm start
```

### Frontend (Production)

```bash
# Build with EAS
eas build --platform android
eas build --platform ios

# Or use Expo Application Services
eas submit --platform android
```

See [FRONTEND_README.md](FRONTEND_README.md) for detailed build instructions.

## 📚 Documentation

- [API Documentation](API_DOCUMENTATION.md) - Complete API reference
- [Backend README](backend/README.md) - Backend setup and details
- [Frontend README](FRONTEND_README.md) - Frontend setup and details
- [Sample Barcodes](BARCODES_FOR_TESTING.md) - Testing barcodes list

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👥 Team

Built with ❤️ for healthier eating choices!

## 🙏 Acknowledgments

- Expo team for amazing React Native tooling
- React Navigation for beautiful navigation
- Nutritionists for health analysis guidelines

---

**Made with React Native & Node.js**

**Note**: This is a demonstration project. For production use, implement proper authentication, database, and security measures.
