# Deployment Guide

Complete guide for deploying the Product Analyzer mobile app to production.

## 📱 Platform Overview

The app can be deployed to:
- **iOS**: App Store (requires Apple Developer account)
- **Android**: Google Play Store
- **Web**: Any static hosting service

## 🚀 Quick Deployment Options

### Option 1: Using EAS Build (Recommended)

Expo Application Services (EAS) provides the easiest way to build and deploy.

#### Initial Setup

1. **Install EAS CLI**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo**
   ```bash
   eas login
   ```

3. **Configure Project**
   ```bash
   eas build:configure
   ```

#### Building for Android

**Development Build:**
```bash
eas build --platform android --profile development
```

**Preview Build (APK):**
```bash
eas build --platform android --profile preview
```

**Production Build (AAB for Play Store):**
```bash
eas build --platform android --profile production
```

#### Building for iOS

**Development Build:**
```bash
eas build --platform ios --profile development
```

**Preview Build:**
```bash
eas build --platform ios --profile preview
```

**Production Build (for App Store):**
```bash
eas build --platform ios --profile production
```

### Option 2: Local Builds

#### Android (Local)

1. **Install Android Studio and SDK**
2. **Configure environment variables**
3. **Generate Android app bundle:**
   ```bash
   expo prebuild
   cd android
   ./gradlew bundleRelease
   ```

#### iOS (Local - macOS only)

1. **Install Xcode**
2. **Install CocoaPods**: `sudo gem install cocoapods`
3. **Build:**
   ```bash
   expo prebuild
   cd ios
   pod install
   xcodebuild -workspace ProductAnalyzer.xcworkspace -scheme ProductAnalyzer
   ```

## 📝 Pre-Deployment Checklist

### Code Quality
- [ ] All features tested on iOS and Android
- [ ] No console errors or warnings
- [ ] Performance optimizations applied
- [ ] Memory leaks checked and fixed
- [ ] Images optimized and compressed

### App Configuration
- [ ] Update `app.json` with correct details
- [ ] Set proper version number
- [ ] Configure app icons and splash screens
- [ ] Set bundle identifiers (iOS) and package names (Android)
- [ ] Configure permissions properly

### Content
- [ ] All text content reviewed
- [ ] Privacy policy created (if needed)
- [ ] Terms of service created (if needed)
- [ ] App description written
- [ ] Screenshots prepared
- [ ] Marketing materials ready

### Security
- [ ] API keys moved to environment variables
- [ ] Sensitive data encrypted
- [ ] SSL/TLS configured for API calls
- [ ] Security audit performed

## 🍎 iOS Deployment

### Prerequisites

1. **Apple Developer Account** ($99/year)
   - Sign up at https://developer.apple.com

2. **App Store Connect Access**
   - Create app in App Store Connect
   - Configure app metadata

### Steps

1. **Configure app.json**
   ```json
   {
     "expo": {
       "ios": {
         "bundleIdentifier": "com.yourcompany.productanalyzer",
         "buildNumber": "1.0.0",
         "supportsTablet": true
       }
     }
   }
   ```

2. **Create App in App Store Connect**
   - Go to https://appstoreconnect.apple.com
   - Create new app
   - Fill in app information
   - Upload screenshots

3. **Build and Submit**
   ```bash
   eas build --platform ios --profile production
   eas submit --platform ios
   ```

4. **Review Process**
   - Submit for review
   - Wait for Apple's approval (typically 1-3 days)
   - App goes live after approval

### iOS App Store Requirements

- **App Icon**: 1024x1024px
- **Screenshots**: Various sizes for different devices
- **Privacy Policy**: Required if collecting user data
- **App Description**: Clear, accurate description
- **Keywords**: Relevant search keywords
- **Support URL**: Website or email for support

## 🤖 Android Deployment

### Prerequisites

1. **Google Play Developer Account** ($25 one-time fee)
   - Sign up at https://play.google.com/console

2. **Signing Key**
   - EAS handles this automatically
   - Or create your own keystore

### Steps

1. **Configure app.json**
   ```json
   {
     "expo": {
       "android": {
         "package": "com.yourcompany.productanalyzer",
         "versionCode": 1,
         "permissions": [
           "CAMERA",
           "READ_EXTERNAL_STORAGE",
           "WRITE_EXTERNAL_STORAGE"
         ]
       }
     }
   }
   ```

2. **Create App in Google Play Console**
   - Go to https://play.google.com/console
   - Create new app
   - Fill in app details
   - Set up store listing

3. **Build and Upload**
   ```bash
   eas build --platform android --profile production
   eas submit --platform android
   ```

4. **Review Process**
   - Submit for review
   - Usually faster than iOS (few hours to 1 day)
   - App goes live after approval

### Google Play Store Requirements

- **App Icon**: 512x512px
- **Feature Graphic**: 1024x500px
- **Screenshots**: At least 2, up to 8 per device type
- **Privacy Policy**: Required
- **App Description**: Up to 4000 characters
- **Target SDK**: Must target recent Android version

## 🌐 Web Deployment

### Build for Web

```bash
expo build:web
```

This creates a `web-build` directory with static files.

### Deployment Options

#### Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy**
   ```bash
   expo build:web
   netlify deploy --dir=web-build --prod
   ```

#### Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   expo build:web
   vercel --prod
   ```

#### GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json**
   ```json
   {
     "scripts": {
       "deploy": "gh-pages -d web-build"
     },
     "homepage": "https://yourusername.github.io/product-analyzer"
   }
   ```

3. **Deploy**
   ```bash
   expo build:web
   npm run deploy
   ```

## 🔄 Continuous Deployment

### GitHub Actions for EAS

Create `.github/workflows/build.yml`:

```yaml
name: Build and Deploy
on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '16'
      
      - name: Setup Expo
        uses: expo/expo-github-action@v7
        with:
          expo-version: latest
          token: ${{ secrets.EXPO_TOKEN }}
      
      - name: Install dependencies
        run: npm install
      
      - name: Build Android
        run: eas build --platform android --non-interactive --no-wait
      
      - name: Build iOS
        run: eas build --platform ios --non-interactive --no-wait
```

## 📊 Post-Deployment

### Monitoring

1. **Analytics**
   - Google Analytics
   - Amplitude
   - Mixpanel

2. **Crash Reporting**
   - Sentry
   - Crashlytics

3. **Performance Monitoring**
   - Firebase Performance
   - New Relic

### App Store Optimization (ASO)

#### Keywords
- Research relevant keywords
- Update regularly based on performance
- Use all available character limits

#### Screenshots
- Show key features
- Use captions
- Update seasonally

#### Reviews
- Respond to user reviews
- Address negative feedback
- Encourage positive reviews (carefully)

### Updates

1. **Version Numbering**
   - Follow semantic versioning
   - Increment appropriately

2. **Release Notes**
   - Clear description of changes
   - Highlight new features
   - List bug fixes

3. **Testing**
   - Beta testing with TestFlight (iOS)
   - Internal testing track (Android)
   - Staged rollout

## 🔐 Environment Variables

For production builds, set up environment variables:

### Create `.env.production`

```env
# API Configuration
API_BASE_URL=https://api.yourbackend.com
ZOMATO_API_KEY=your_zomato_key
NUTRITIONIX_APP_ID=your_app_id
NUTRITIONIX_API_KEY=your_api_key

# Analytics
GOOGLE_ANALYTICS_ID=UA-XXXXX-X
SENTRY_DSN=https://xxx@sentry.io/xxx

# Feature Flags
ENABLE_SOCIAL_SHARING=true
ENABLE_OFFLINE_MODE=true
```

### Access in Code

```javascript
import Constants from 'expo-constants';

const API_BASE_URL = Constants.manifest.extra.apiBaseUrl;
```

### Configure in app.json

```json
{
  "expo": {
    "extra": {
      "apiBaseUrl": process.env.API_BASE_URL,
      "zomatoApiKey": process.env.ZOMATO_API_KEY
    }
  }
}
```

## 📱 Over-The-Air (OTA) Updates

Expo allows instant updates without app store submission:

### Setup

```bash
eas update:configure
```

### Publish Update

```bash
eas update --branch production --message "Bug fixes and improvements"
```

### Channels

- **Development**: For testing
- **Preview**: For beta testers
- **Production**: For live app

### Limitations

OTA updates can't:
- Change native code
- Modify permissions
- Update app version

## 🧪 Beta Testing

### iOS - TestFlight

1. Build app with EAS
2. Submit to TestFlight
3. Invite testers via email
4. Collect feedback

### Android - Internal Testing

1. Upload to Play Console
2. Add testers via email
3. Share testing link
4. Gather feedback

## 📈 Metrics to Track

### Technical Metrics
- Crash rate
- App size
- Load time
- API response time
- Memory usage

### User Metrics
- Downloads
- Active users (DAU/MAU)
- Session length
- Retention rate
- Feature usage

### Business Metrics
- Conversion rate
- User acquisition cost
- Revenue (if applicable)
- Review ratings
- Support tickets

## 🆘 Troubleshooting

### Build Failures

**Issue**: Build fails on EAS
- Check error logs
- Verify app.json configuration
- Ensure all dependencies are compatible
- Check for native module issues

**Issue**: iOS build rejected
- Review Apple's rejection reason
- Fix issues and resubmit
- Update metadata if needed

**Issue**: Android build rejected
- Check policy violations
- Update permissions
- Ensure content compliance

### Post-Deployment Issues

**Issue**: App crashes on launch
- Check crash reports
- Test on affected devices
- Roll back or push hotfix

**Issue**: Features not working
- Verify API endpoints
- Check permissions
- Review error logs

## 📚 Resources

### Documentation
- [Expo EAS Docs](https://docs.expo.dev/eas/)
- [iOS Developer](https://developer.apple.com)
- [Android Developer](https://developer.android.com)

### Tools
- [App Icon Generator](https://www.appicon.co/)
- [Screenshot Maker](https://www.appstorescreenshot.com/)
- [ASO Tools](https://www.appfollow.io/)

### Communities
- [Expo Forums](https://forums.expo.dev/)
- [React Native Community](https://www.reactnative.dev/community/overview)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/expo)

---

## Quick Command Reference

```bash
# EAS Build
eas build --platform android --profile production
eas build --platform ios --profile production
eas build --platform all --profile production

# EAS Submit
eas submit --platform android
eas submit --platform ios
eas submit --platform all

# EAS Update
eas update --branch production
eas update --branch staging

# Web Build
expo build:web

# Local Development
npm start
npm run android
npm run ios
npm run web
```

---

For questions about deployment, please refer to the [Expo documentation](https://docs.expo.dev/) or open an issue.
