# Product Analyzer Mobile App

A comprehensive React Native mobile application built with Expo that analyzes product images, provides health and popularity ratings, suggests healthier alternatives, and recommends complementary dishes from food delivery platforms like Zomato and Swiggy.

## Features

### 🎯 Core Functionality

1. **Image Upload & Capture**
   - Upload product images from gallery
   - Take photos directly using the camera
   - Image preview with edit options

2. **Product Analysis**
   - Health score rating (based on nutritional factors)
   - Popularity score rating
   - Overall rating calculation
   - Detailed nutritional information
   - Pros and cons analysis

3. **Healthier Alternatives**
   - Suggests better product alternatives
   - Comparative health scores
   - Price ranges and availability information
   - Reasoning for each recommendation

4. **Dish Suggestions**
   - Integration with Zomato and Swiggy (mock API)
   - Dishes that pair well with the product
   - Price ranges for each dish
   - Restaurant information and ratings
   - Complementary pairing descriptions

### 🎨 UI/UX Features

- Clean and intuitive mobile-friendly design
- Smooth gradient animations
- Tab-based navigation for organized content
- Loading states and animations
- Responsive layout for various screen sizes
- Material Design-inspired components

## Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: React Navigation (Native Stack)
- **UI Components**: Custom components with React Native
- **Icons**: Expo Vector Icons (Ionicons)
- **Gradients**: Expo Linear Gradient
- **Image Handling**: Expo Image Picker
- **Safe Areas**: React Native Safe Area Context

## Project Structure

```
project/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── RatingCard.js
│   │   ├── AlternativeCard.js
│   │   ├── DishCard.js
│   │   └── LoadingOverlay.js
│   ├── screens/           # Screen components
│   │   ├── HomeScreen.js
│   │   └── ResultsScreen.js
│   ├── services/          # API and business logic
│   │   └── productService.js
│   ├── utils/             # Helper functions
│   │   └── imagePickerHelper.js
│   ├── styles/            # Shared styles and themes
│   │   └── colors.js
│   └── data/              # Mock data and databases
│       ├── products.js
│       └── dishes.js
├── assets/                # Images, fonts, etc.
├── App.js                 # Main app entry point
├── app.json              # Expo configuration
└── package.json          # Dependencies

```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (optional, will be installed automatically)
- For iOS: macOS with Xcode (or use Expo Go app)
- For Android: Android Studio (or use Expo Go app)

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

   Or use specific platforms:
   ```bash
   npm run android   # For Android
   npm run ios       # For iOS (macOS only)
   npm run web       # For web browser
   ```

## Running the App

### Using Expo Go (Recommended for Quick Testing)

1. Install Expo Go app on your mobile device:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Start the development server:
   ```bash
   npm start
   ```

3. Scan the QR code displayed in the terminal or browser with:
   - iOS: Camera app
   - Android: Expo Go app

### Building for Production

#### Android APK
```bash
expo build:android
```

#### iOS IPA
```bash
expo build:ios
```

## Configuration

### Camera and Gallery Permissions

The app requires camera and media library permissions, which are configured in `app.json`:

```json
{
  "plugins": [
    [
      "expo-image-picker",
      {
        "photosPermission": "The app needs access to your photos to analyze product images.",
        "cameraPermission": "The app needs access to your camera to capture product images."
      }
    ]
  ]
}
```

## App Features in Detail

### Home Screen

- **Hero Section**: Displays app title and description with gradient background
- **Image Upload**: Tap to select from gallery or take a photo
- **Feature Cards**: Highlights key app capabilities
- **Analyze Button**: Initiates product analysis

### Results Screen

#### Ratings Tab
- Nutritional information grid
- Health score with visual progress bar
- Popularity score with visual progress bar
- Overall rating
- Pros and cons comparison

#### Alternatives Tab
- List of healthier alternatives
- Health score comparison
- Price and availability information
- Reasoning for each suggestion

#### Dishes Tab
- Zomato dish suggestions
- Swiggy dish suggestions
- Restaurant information
- Price ranges
- Ratings and reviews
- Complementary pairing descriptions

## API Integration

Currently, the app uses mock data for product analysis and dish suggestions. To integrate with real APIs:

### Zomato API Integration

1. Get API key from [Zomato Developers](https://developers.zomato.com/api)
2. Update `src/services/productService.js`:

```javascript
const ZOMATO_API_KEY = 'your-api-key';
const ZOMATO_BASE_URL = 'https://developers.zomato.com/api/v2.1';

export const fetchZomatoDishes = async (query) => {
  const response = await fetch(
    `${ZOMATO_BASE_URL}/search?q=${query}`,
    {
      headers: {
        'user-key': ZOMATO_API_KEY,
      },
    }
  );
  return response.json();
};
```

### Swiggy API Integration

Swiggy doesn't have a public API, but you can use web scraping or partner APIs if available.

### Product Analysis API

For real-time product analysis, consider integrating:
- Google Cloud Vision API for image recognition
- Nutritionix API for nutritional data
- Custom ML model for product identification

## Customization

### Changing Colors and Theme

Edit `src/styles/colors.js`:

```javascript
export const colors = {
  primary: '#FF6B35',      // Main brand color
  secondary: '#004E89',    // Secondary color
  accent: '#F77F00',       // Accent color
  // ... more colors
};
```

### Adding More Products

Edit `src/data/products.js` to add more products to the database:

```javascript
export const productsDatabase = {
  'your-product-key': {
    name: 'Product Name',
    category: 'Category',
    healthScore: 7.5,
    popularityScore: 8.0,
    // ... more properties
  },
};
```

### Adding More Dishes

Edit `src/data/dishes.js` to add more dish suggestions:

```javascript
export const dishSuggestions = {
  'product-key': {
    zomato: [/* dish objects */],
    swiggy: [/* dish objects */],
  },
};
```

## Development

### Running Tests

```bash
npm test
```

### Linting

```bash
npm run lint
```

### Formatting Code

```bash
npm run format
```

## Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npm start -- --reset-cache
   ```

2. **iOS build issues**
   ```bash
   cd ios && pod install && cd ..
   npm run ios
   ```

3. **Android build issues**
   ```bash
   cd android && ./gradlew clean && cd ..
   npm run android
   ```

4. **Permission issues**
   - Ensure app.json includes proper permissions
   - Check device settings for camera/gallery access

## Performance Optimization

- Images are compressed to 80% quality
- Lazy loading for dish cards
- Optimized re-renders with React.memo
- Efficient state management

## Future Enhancements

- [ ] Add user authentication
- [ ] Save favorite alternatives
- [ ] Order directly from Zomato/Swiggy
- [ ] Barcode scanning for products
- [ ] Compare multiple products
- [ ] Offline mode with cached data
- [ ] Social sharing features
- [ ] User reviews and ratings
- [ ] Personalized recommendations based on preferences
- [ ] Integration with fitness trackers

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email support@productanalyzer.com or open an issue in the GitHub repository.

## Acknowledgments

- Expo team for the amazing framework
- React Native community
- Icon designs from Ionicons
- Inspiration from various food and health apps

---

**Made with ❤️ using React Native and Expo**
