# Quick Start Guide - Food Health Analyzer

This guide will help you set up and run the Food Health Analyzer application in minutes.

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo Go app on your mobile device (for testing)

## 🚀 Setting Up the Application

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Validate Data Files

```bash
npm run seed
```

You should see:
```
✓ Foods database: 25 products
✓ Recommendations database: 35 dishes
✅ Data validation completed successfully!
```

### Step 3: Start Backend Server

```bash
npm start
```

The server will start on `http://localhost:5000`

### Step 4: Install Frontend Dependencies (New Terminal)

```bash
cd ..
npm install
```

### Step 5: Start Frontend Application

```bash
npm start
```

This will start the Expo development server.

## 📱 Running on Your Device

### Android

1. Install Expo Go from Play Store
2. Scan the QR code from terminal
3. App will load on your device

### iOS

1. Install Expo Go from App Store
2. Scan the QR code from terminal
3. App will load on your device

### Web

```bash
npm run web
```

## 🧪 Testing the Application

### Test with Barcode Scanning

1. Open the app on your device
2. Tap "Scan Barcode"
3. Allow camera permissions if prompted
4. Use a sample barcode: `8901234567890`
5. View the health analysis and recommendations

### Sample Barcodes

| Barcode | Product | Health Status |
|---------|----------|---------------|
| 8901234567890 | Balaji Wafers | Unhealthy 😟 |
| 8906789012345 | Amul Milk | Healthy 😊 |
| 8904567890123 | Britannia Digestive | Moderately Healthy 😊 |
| 8902345678901 | Lay's Classic Salted | Unhealthy 😟 |

See `BARCODES_FOR_TESTING.md` for complete list.

## 🔧 Troubleshooting

### Backend Issues

**Server not starting:**
```bash
# Check if port 5000 is in use
lsof -i :5000  # Mac/Linux
netstat -ano | findstr :5000  # Windows

# Kill the process if needed
kill -9 <PID>
```

**Database errors:**
```bash
cd backend
npm run seed
```

### Frontend Issues

**Camera not working:**
- Check camera permissions in device settings
- Restart Expo app
- Try on a different device/simulator

**API connection failed on device:**
1. Find your computer's IP address:
   ```bash
   # Mac/Linux
   ifconfig | grep "inet "

   # Windows
   ipconfig
   ```

2. Edit `src/services/api.js`:
   ```javascript
   const API_BASE_URL = 'http://YOUR_IP_ADDRESS:5000/api';
   ```

3. Restart the frontend app

**Barcode not scanning:**
- Ensure good lighting
- Hold device steady
- Align barcode with scan area
- Use sample barcodes from the list

## 📊 Testing APIs Directly

### Test Food Analysis
```bash
curl -X POST http://localhost:5000/api/foods/analyze-food \
  -H "Content-Type: application/json" \
  -d '{"barcode":"8901234567890"}'
```

### Test Recommendations
```bash
curl http://localhost:5000/api/recommendations?price=100
```

## 🏗️ Project Structure

```
food-health-analyzer/
├── backend/           # Node.js API
│   ├── data/         # JSON databases
│   ├── routes/       # API routes
│   ├── controllers/  # Business logic
│   ├── utils/        # Helpers
│   └── server.js     # Main entry
├── src/             # React Native app
│   ├── screens/      # App screens
│   ├── components/   # UI components
│   ├── services/     # API calls
│   └── styles/      # Theme
└── App.js          # Root component
```

## 📖 Documentation

- [README.md](README.md) - Complete project overview
- [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - API reference
- [backend/README.md](backend/README.md) - Backend details
- [FRONTEND_README.md](FRONTEND_README.md) - Frontend details
- [BARCODES_FOR_TESTING.md](BARCODES_FOR_TESTING.md) - Test barcodes

## ✨ Features Overview

### Backend Features
- ✅ Food product analysis by barcode
- ✅ Health status calculation
- ✅ Recommendation system with price filtering
- ✅ JSON file storage
- ✅ RESTful API with CORS

### Frontend Features
- ✅ Real-time barcode scanning with camera
- ✅ Image upload from gallery/camera
- ✅ Health analysis with emoji indicators
- ✅ Star rating display
- ✅ Recommendation browsing with filters
- ✅ Beautiful pastel theme
- ✅ Cross-platform support (Android, iOS, Web)

## 🎯 Success Criteria

- ✅ User can scan barcode using Expo Camera
- ✅ Backend identifies product and calculates health status
- ✅ Frontend displays product info and star rating
- ✅ User can view recommendations filtered by price
- ✅ All APIs respond with correct JSON format
- ✅ Backend runs on localhost:5000

## 💡 Tips

1. **Use two terminal windows**: one for backend, one for frontend
2. **Keep backend running**: The app needs it for all functionality
3. **Test with sample barcodes**: Real barcodes may not be in our database
4. **Check IP address**: For device testing, use your computer's IP

## 🆘 Getting Help

If you encounter issues:

1. Check the troubleshooting section above
2. Review API documentation
3. Ensure backend is running
4. Verify API URL configuration
5. Check device permissions

## 📞 Support

For issues or questions, refer to the detailed documentation files or check the project README.

---

**Happy Scanning! 🍎📱**
