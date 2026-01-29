# Quick Start Guide

Get your Product Analyzer app up and running in 5 minutes!

## 🚀 Quick Setup

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start the App

```bash
npm start
```

This will open the Expo Developer Tools in your browser.

### Step 3: Run on Your Device

#### Option A: Using Expo Go (Easiest)

1. Install **Expo Go** on your phone:
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Android - Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Scan the QR code shown in your terminal or browser:
   - **iOS**: Use the Camera app
   - **Android**: Use the Expo Go app

3. The app will load on your device!

#### Option B: Using Android Emulator

```bash
npm run android
```

#### Option C: Using iOS Simulator (macOS only)

```bash
npm run ios
```

## 📱 Using the App

### 1. Home Screen

- Tap the **upload box** or **camera icon**
- Choose to either:
  - 📸 Take a photo
  - 🖼️ Select from gallery

### 2. Upload a Product Image

- For testing, upload any snack packet image
- The app works best with clear, well-lit images
- Supported: Balaji, Lays, Kurkure, or any snack

### 3. Analyze the Product

- Tap the **"Analyze Product"** button
- Wait for analysis (1-2 seconds)

### 4. View Results

Navigate through three tabs:

#### 📊 Ratings Tab
- View health score, popularity, and overall rating
- Check nutritional information
- See pros and cons

#### 🌱 Alternatives Tab
- Discover healthier alternatives
- Compare health scores
- Check prices and availability

#### 🍽️ Dishes Tab
- Browse Zomato suggestions
- Explore Swiggy recommendations
- See price ranges and ratings

## 🧪 Testing the App

### Test with Sample Scenarios

1. **Scenario 1: Standard Snack**
   - Use any chip/snack packet image
   - Should show moderate health scores
   - Will suggest healthier alternatives

2. **Scenario 2: Healthy Product**
   - Use an image with "makhana" or "healthy" in filename
   - Should show high health scores
   - Will show fewer alternatives

## 🔧 Troubleshooting

### App won't start?

```bash
# Clear cache and restart
npm start -- --reset-cache
```

### Permission issues?

- Make sure you allow camera and gallery permissions when prompted
- Go to phone Settings → Apps → Expo Go → Permissions

### QR code not working?

- Try connecting both devices to the same WiFi
- Or use the "Tunnel" connection method in Expo

### Metro bundler errors?

```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
npm start
```

## 📂 Project Structure Overview

```
src/
├── screens/        # Main app screens
├── components/     # Reusable UI components
├── services/       # API and data services
├── data/          # Mock product and dish data
└── utils/         # Helper functions
```

## 🎨 Customization Quick Tips

### Change App Colors

Edit `src/styles/colors.js`:

```javascript
export const colors = {
  primary: '#FF6B35',  // Your brand color
  // ...
};
```

### Add More Products

Edit `src/data/products.js`:

```javascript
'your-product-id': {
  name: 'Your Product',
  healthScore: 7.5,
  // ...
}
```

### Modify Dishes

Edit `src/data/dishes.js`:

```javascript
zomato: [
  {
    name: 'Your Dish',
    priceRange: '₹100-200',
    // ...
  }
]
```

## 📱 Building for Production

### Android APK

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build APK
eas build -p android --profile preview
```

### iOS App

```bash
# Build for iOS (requires Apple Developer account)
eas build -p ios --profile preview
```

## 🆘 Getting Help

### Common Questions

**Q: Can I use this without internet?**
A: Yes! The current version works offline with mock data.

**Q: How do I add real API integration?**
A: Check `API_DOCUMENTATION.md` for detailed instructions.

**Q: Can I customize the UI?**
A: Absolutely! All styles are in `src/styles/` and component files.

**Q: Does it work on tablets?**
A: Yes! The responsive design works on all screen sizes.

### Need More Help?

1. Check the full [README.md](README.md)
2. Review [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
3. Open an issue on GitHub
4. Check [Expo Documentation](https://docs.expo.dev)

## 🎯 Next Steps

Once you're comfortable with the basics:

1. ✅ Customize the color scheme
2. ✅ Add your own product database
3. ✅ Integrate real APIs (see API_DOCUMENTATION.md)
4. ✅ Add user authentication
5. ✅ Implement favorites feature
6. ✅ Add social sharing

## 📚 Useful Commands

```bash
# Start development server
npm start

# Start with clear cache
npm start -- --reset-cache

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run in web browser
npm run web

# Check for updates
npm outdated

# Update dependencies
npm update
```

## 🌟 Pro Tips

1. **Hot Reloading**: Changes to your code will automatically reload the app
2. **Shake to Open Menu**: Shake your device to open the developer menu
3. **Fast Refresh**: Most changes appear instantly without losing app state
4. **Debug Mode**: Press `Cmd+D` (iOS) or `Cmd+M` (Android) to open debug menu

---

**Happy Coding! 🎉**

For detailed documentation, see [README.md](README.md)
