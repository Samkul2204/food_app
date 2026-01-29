# Contributing to Product Analyzer

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to the Product Analyzer mobile app.

## 🤝 How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:

- **Clear title**: Describe the bug concisely
- **Steps to reproduce**: List exact steps to reproduce the issue
- **Expected behavior**: What should happen
- **Actual behavior**: What actually happens
- **Screenshots**: If applicable
- **Environment**: Device, OS version, Expo version

Example:
```
Title: App crashes when selecting image on Android 12

Steps:
1. Tap "Upload Image" button
2. Select "Gallery"
3. Choose any image
4. App crashes

Expected: Image should be selected and displayed
Actual: App crashes to home screen

Device: Samsung Galaxy S21
OS: Android 12
Expo: v54.0.32
```

### Suggesting Features

Create an issue with:

- **Feature description**: Clear explanation of the feature
- **Use case**: Why is this feature needed?
- **Proposed solution**: How should it work?
- **Alternatives**: Other ways to achieve the same goal

### Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/product-analyzer.git
   cd product-analyzer
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the code style guidelines
   - Add comments for complex logic
   - Test thoroughly

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new feature description"
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Provide a clear title and description
   - Reference any related issues
   - Include screenshots for UI changes

## 📝 Code Style Guidelines

### JavaScript

- Use ES6+ syntax
- Use functional components with hooks
- Use arrow functions for callbacks
- Use async/await for asynchronous operations
- Use meaningful variable names

**Good:**
```javascript
const fetchProductData = async (imageUri) => {
  try {
    const response = await analyzeProductImage(imageUri);
    return response;
  } catch (error) {
    console.error('Failed to fetch product data:', error);
    throw error;
  }
};
```

**Bad:**
```javascript
function getData(img) {
  return analyzeProductImage(img).then(res => res).catch(e => console.log(e));
}
```

### React Native Components

- Use StyleSheet for styling
- Extract reusable styles to colors.js
- Use destructuring for props
- Keep components small and focused

**Good:**
```javascript
const ProductCard = ({ product, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.description}>{product.description}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    backgroundColor: colors.surface,
  },
  title: {
    fontSize: fontSize.lg,
    color: colors.textPrimary,
  },
});
```

### File Organization

- One component per file
- File names match component names
- Group related files in folders
- Keep imports organized

**Import order:**
1. React imports
2. React Native imports
3. Third-party libraries
4. Local components
5. Services and utilities
6. Styles and constants

```javascript
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import RatingCard from '../components/RatingCard';
import { fetchProductData } from '../services/productService';
import { colors, spacing } from '../styles/colors';
```

### Naming Conventions

- **Components**: PascalCase (e.g., `ProductCard.js`)
- **Functions**: camelCase (e.g., `fetchProductData`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)
- **Files**: PascalCase for components, camelCase for utilities

### Comments

Add comments for:
- Complex algorithms
- Non-obvious logic
- API integrations
- Workarounds

**Don't comment:**
- Obvious code
- Self-explanatory functions
- Every single line

**Good:**
```javascript
// Calculate health score based on multiple nutritional factors
// Weight: calories (30%), fat (25%), sodium (25%), protein (20%)
const calculateHealthScore = (nutrition) => {
  const calorieScore = (2000 - nutrition.calories) / 2000;
  const fatScore = (70 - nutrition.fat) / 70;
  // ... more complex logic
};
```

**Bad:**
```javascript
// Set the name variable
const name = product.name;
```

## 🧪 Testing

### Before Submitting PR

1. **Test on multiple devices**
   - iOS simulator/device
   - Android emulator/device
   - Different screen sizes

2. **Check for errors**
   - No console errors
   - No warnings (unless justified)
   - Proper error handling

3. **Test edge cases**
   - No image selected
   - Network failure
   - Large images
   - Slow connections

4. **Verify UI**
   - No layout issues
   - Responsive design works
   - Animations smooth
   - Proper loading states

### Writing Tests (Future)

When tests are implemented:

```javascript
describe('ProductService', () => {
  it('should analyze product image', async () => {
    const result = await analyzeProductImage('test.jpg');
    expect(result).toHaveProperty('name');
    expect(result.healthScore).toBeGreaterThanOrEqual(0);
  });

  it('should handle analysis errors', async () => {
    await expect(analyzeProductImage(null)).rejects.toThrow();
  });
});
```

## 🎨 UI/UX Guidelines

### Design Principles

1. **Consistency**: Use the defined color palette and spacing
2. **Simplicity**: Keep interfaces clean and intuitive
3. **Feedback**: Show loading states and confirmations
4. **Accessibility**: Ensure readable text and proper touch targets

### Colors

Use colors from `src/styles/colors.js`:

```javascript
import { colors } from '../styles/colors';

// Primary actions
backgroundColor: colors.primary

// Text
color: colors.textPrimary  // Main text
color: colors.textSecondary  // Secondary text
color: colors.textLight  // Hints, placeholders

// Status
color: colors.success  // Positive actions
color: colors.warning  // Warnings
color: colors.danger  // Errors, destructive actions
```

### Spacing

Use consistent spacing:

```javascript
import { spacing } from '../styles/colors';

padding: spacing.md  // Standard padding
margin: spacing.lg  // Section spacing
```

### Typography

Use defined font sizes:

```javascript
import { fontSize } from '../styles/colors';

fontSize: fontSize.xl  // Headlines
fontSize: fontSize.lg  // Subheadings
fontSize: fontSize.md  // Body text
fontSize: fontSize.sm  // Secondary text
```

## 📱 Platform-Specific Guidelines

### iOS

- Respect safe areas
- Use iOS-style animations
- Follow Human Interface Guidelines

### Android

- Use Material Design principles
- Handle back button properly
- Request permissions correctly

### Web

- Ensure responsive design
- Handle mouse interactions
- Provide keyboard navigation

## 🔍 Code Review Process

### What Reviewers Look For

1. **Code quality**
   - Follows style guidelines
   - No unnecessary complexity
   - Proper error handling

2. **Functionality**
   - Works as expected
   - No bugs introduced
   - Edge cases handled

3. **Performance**
   - No unnecessary re-renders
   - Efficient algorithms
   - Proper memory management

4. **Documentation**
   - Clear commit messages
   - Updated README if needed
   - Commented complex code

### Review Response

- Be open to feedback
- Ask questions if unclear
- Make requested changes promptly
- Thank reviewers for their time

## 🚀 Release Process

1. **Version bump** in package.json
2. **Update CHANGELOG.md**
3. **Test thoroughly**
4. **Create release branch**
5. **Submit for review**
6. **Merge to main**
7. **Tag release**
8. **Build and publish**

## 📚 Resources

### Learning

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [JavaScript ES6+](https://javascript.info/)

### Tools

- [React DevTools](https://react-devtools-tutorial.vercel.app/)
- [Expo DevTools](https://docs.expo.dev/workflow/debugging/)
- [VSCode React Native](https://marketplace.visualstudio.com/items?itemName=msjsdiag.vscode-react-native)

## 🙏 Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Acknowledged in the app (for major contributions)

## ❓ Questions?

- Check existing issues and PRs
- Read the documentation
- Ask in discussions
- Contact maintainers

---

Thank you for contributing to Product Analyzer! 🎉
