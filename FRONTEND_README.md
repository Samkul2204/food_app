# Food Health Analyzer - Frontend

React Native Expo mobile application for food health analysis with barcode scanning and recommendations.

## Features

- **Barcode Scanning**: Use device camera to scan product barcodes
- **Image Upload**: Upload product images from gallery or camera
- **Health Analysis**: Get instant health ratings and nutritional information
- **Recommendations**: Discover healthy dishes from Zomato and Swiggy
- **Price Filtering**: Filter recommendations by price
- **Pastel Theme**: Beautiful, modern UI with cute emoji indicators
- **Cross-Platform**: Works on Android, iOS, and Web

## Tech Stack

- React Native with Expo SDK 54
- React Navigation v7 (Native Stack & Bottom Tabs)
- Expo Camera for barcode scanning
- Expo Image Picker for image upload
- Axios for API communication
- Expo Linear Gradient for beautiful gradients
- Expo Vector Icons (Ionicons)

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo Go app on your device (for testing)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the Expo development server:
```bash
npm start
```

3. Run on your preferred platform:
```bash
# Android
npm run android

# iOS (macOS only)
npm run ios

# Web
npm run web
```

## Configuration

### API Base URL

The API base URL is configured in `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

**Important**: When testing on a physical device, replace `localhost` with your computer's local IP address:

```javascript
const API_BASE_URL = 'http://192.168.1.X:5000/api';
```

To find your IP address:
- **Mac/Linux**: Run `ifconfig` or `ipconfig getifaddr en0`
- **Windows**: Run `ipconfig` and look for IPv4 Address

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── HealthBadge.js          # Health status badge with emoji
│   ├── LoadingOverlay.js       # Loading spinner overlay
│   ├── ProductCard.js          # Product information card
│   ├── RecommendationCard.js   # Recommendation display card
│   ├── StarRating.js           # Star rating display
│   ├── AlternativeCard.js      # Alternative product card
│   ├── DishCard.js             # Dish recommendation card
│   └── RatingCard.js           # Rating display card
├── screens/             # Screen components
│   ├── HomeScreen.js           # Main home screen
│   ├── BarcodeScanner.js       # Camera barcode scanner
│   ├── ResultsScreen.js        # Analysis results with tabs
│   └── RecommendationsScreen.js # Recommendations list
├── services/            # API services
│   ├── api.js                  # Axios instance configuration
│   ├── barcodeService.js       # Food analysis API calls
│   ├── recommendationService.js # Recommendations API calls
│   └── productService.js       # Product services
├── styles/              # Theme and styles
│   ├── colors.js               # Main style exports
│   └── theme.js                # Pastel color theme
├── utils/               # Utility functions
│   ├── imagePickerHelper.js    # Image picker utilities
│   └── helpers.js              # Helper functions
└── data/                # Mock data
    └── mockFood.js             # Sample barcode data
```

## Components

### HealthBadge
Displays health status with emoji indicator and color-coded background.

```jsx
<HealthBadge status="Healthy" />  // 😊 Green
<HealthBadge status="Unhealthy" />  // 😟 Red
```

### StarRating
Displays star rating with full, half, and empty stars.

```jsx
<StarRating rating={4} maxStars={5} size={24} />
```

### ProductCard
Gradient card displaying product information, health status, rating, and nutrition.

```jsx
<ProductCard product={productData} />
```

### RecommendationCard
Gradient card showing dish recommendations with source badge.

```jsx
<RecommendationCard recommendation={recommendationData} />
```

## Screens

### HomeScreen
Main screen with two options:
- **Scan Barcode**: Opens camera for barcode scanning
- **Upload Image**: Uploads product image (demo mode)

### BarcodeScanner
Real-time camera view with barcode detection:
- Auto-detects barcodes
- Supports EAN-13, EAN-8, UPC-A, UPC-E, Code128
- Preview scan area with corner markers

### ResultsScreen
Tab-based screen showing:
- **Results Tab**: Product details, nutrition, health rating
- **Recommendations Tab**: Food recommendations with price filters

## Services

### barcodeService
```javascript
import { analyzeFoodByBarcode } from '../services/barcodeService';

const result = await analyzeFoodByBarcode('8901234567890');
```

### recommendationService
```javascript
import { getRecommendations } from '../services/recommendationService';

// Get all recommendations
const result = await getRecommendations();

// Get with price filter
const result = await getRecommendations(100);
```

## Styling

### Pastel Theme

The app uses a cute pastel color palette:

```javascript
{
  primary: '#FFB5C5',      // Pastel Pink
  secondary: '#B4D8E7',    // Pastel Blue
  accent: '#C5E1A5',       // Pastel Green
  success: '#A7F3D0',      // Pastel Green
  warning: '#FDE68A',      // Pastel Yellow
  danger: '#FECACA',       // Pastel Red
}
```

### Gradients

Several gradient presets are available:
- `gradient1`: Pink gradient
- `gradient2`: Blue gradient
- `gradient3`: Green gradient
- `gradient4`: Yellow gradient
- `gradient5`: Red gradient

## Permissions

The app requires the following permissions:

### Android
- `CAMERA`: For barcode scanning and photo capture
- `READ_EXTERNAL_STORAGE`: For accessing gallery
- `WRITE_EXTERNAL_STORAGE`: For saving images

### iOS
- Camera access
- Photo library access

These are configured in `app.json`.

## Testing

### Sample Barcodes

Use the following barcodes for testing:

| Barcode | Product | Health |
|---------|---------|--------|
| 8901234567890 | Balaji Wafers | Unhealthy |
| 8906789012345 | Amul Milk | Healthy |
| 8904567890123 | Britannia Digestive | Moderate |

See `BARCODES_FOR_TESTING.md` for complete list.

### Testing Workflow

1. Start backend server:
   ```bash
   cd backend
   npm start
   ```

2. Start frontend:
   ```bash
   npm start
   ```

3. Scan a barcode from the test list
4. View health analysis results
5. Browse recommendations with price filters

## Error Handling

The app handles errors gracefully:

- **API Errors**: Shows alert with error message
- **Camera Permissions**: Requests permission if not granted
- **Network Errors**: Displays connection error message
- **Not Found**: Alerts when product doesn't exist

## Navigation

### Stack Navigator
```
Home → BarcodeScanner → Results (with Tabs)
     ↓
  Upload → Results (with Tabs)
```

### Tab Navigator (Results Screen)
```
Results Screen
├── Results Tab
└── Recommendations Tab
```

## Responsive Design

The app is designed to work on:
- **Mobile**: Primary target (Android & iOS)
- **Tablet**: Adapts layout for larger screens
- **Web**: Works in browser with webcam support

## Accessibility

- High contrast text on pastel backgrounds
- Large touch targets (minimum 44x44)
- Semantic icon usage
- Clear visual hierarchy

## Performance Optimizations

- Lazy loading of components
- Optimized images
- Efficient API calls
- Smooth animations

## Troubleshooting

### Camera not working
- Check camera permissions in device settings
- Ensure Expo Camera is installed
- Try restarting the Expo app

### API connection failed
- Verify backend server is running
- Check API URL configuration
- Ensure device and computer are on same network
- Try using IP address instead of localhost

### Barcode not scanning
- Ensure good lighting
- Hold device steady
- Align barcode with scan area
- Try different barcode formats

## Building for Production

### Android
```bash
# Build APK
eas build --platform android

# Build app bundle
eas build --platform android --profile production
```

### iOS
```bash
# Build for App Store
eas build --platform ios --profile production
```

See [Expo Build](https://docs.expo.dev/build/introduction/) for more details.

## Support

For issues or questions:
1. Check the [API Documentation](API_DOCUMENTATION.md)
2. Review sample barcodes in [BARCODES_FOR_TESTING.md](BARCODES_FOR_TESTING.md)
3. Ensure backend server is running
4. Check API configuration in `src/services/api.js`
