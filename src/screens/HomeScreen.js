import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { pickImageFromGallery, takePhoto } from '../utils/imagePickerHelper';
import { analyzeProductImage } from '../services/productService';
import LoadingOverlay from '../components/LoadingOverlay';
import { colors, spacing, borderRadius, fontSize } from '../styles/colors';

const HomeScreen = ({ navigation }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImagePick = async (method) => {
    let imageUri;
    if (method === 'gallery') {
      imageUri = await pickImageFromGallery();
    } else {
      imageUri = await takePhoto();
    }

    if (imageUri) {
      setSelectedImage(imageUri);
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) {
      Alert.alert('No Image', 'Please select or capture an image first');
      return;
    }

    setLoading(true);
    try {
      const productData = await analyzeProductImage(selectedImage);
      setLoading(false);
      navigation.navigate('Results', { 
        productData,
        imageUri: selectedImage 
      });
    } catch (error) {
      setLoading(false);
      Alert.alert('Error', 'Failed to analyze the product. Please try again.');
    }
  };

  const showImageSourceOptions = () => {
    Alert.alert(
      'Select Image Source',
      'Choose how you want to upload the product image',
      [
        {
          text: 'Camera',
          onPress: () => handleImagePick('camera'),
        },
        {
          text: 'Gallery',
          onPress: () => handleImagePick('gallery'),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <LoadingOverlay visible={loading} message="Analyzing product..." />
      
      <LinearGradient
        colors={colors.gradient1}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <Ionicons name="nutrition" size={40} color={colors.surface} />
          <Text style={styles.headerTitle}>Product Analyzer</Text>
          <Text style={styles.headerSubtitle}>
            Discover healthier alternatives and food pairings
          </Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.uploadSection}>
          <Text style={styles.sectionTitle}>Upload Product Image</Text>
          
          {selectedImage ? (
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: selectedImage }} style={styles.imagePreview} />
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => setSelectedImage(null)}
              >
                <Ionicons name="close-circle" size={32} color={colors.danger} />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.uploadBox}
              onPress={showImageSourceOptions}
            >
              <Ionicons name="camera" size={64} color={colors.textLight} />
              <Text style={styles.uploadText}>Tap to capture or select image</Text>
              <Text style={styles.uploadSubtext}>
                Upload a product image to get started
              </Text>
            </TouchableOpacity>
          )}

          <View style={styles.buttonContainer}>
            {selectedImage && (
              <TouchableOpacity
                style={styles.changeButton}
                onPress={showImageSourceOptions}
              >
                <Ionicons name="images" size={20} color={colors.secondary} />
                <Text style={styles.changeButtonText}>Change Image</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>What You'll Get</Text>
          
          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="analytics" size={24} color={colors.primary} />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Health & Popularity Rating</Text>
              <Text style={styles.featureDescription}>
                Get comprehensive ratings based on health factors and popularity
              </Text>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="leaf" size={24} color={colors.success} />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Healthier Alternatives</Text>
              <Text style={styles.featureDescription}>
                Discover better options with nutritional comparisons
              </Text>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="restaurant" size={24} color={colors.accent} />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Food Pairings</Text>
              <Text style={styles.featureDescription}>
                Get dish suggestions from Zomato and Swiggy with prices
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {selectedImage && (
        <View style={styles.bottomBar}>
          <TouchableOpacity style={styles.analyzeButton} onPress={analyzeImage}>
            <LinearGradient
              colors={colors.gradient1}
              style={styles.analyzeButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Ionicons name="scan" size={24} color={colors.surface} />
              <Text style={styles.analyzeButtonText}>Analyze Product</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: spacing.xxl + spacing.lg,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.surface,
    marginTop: spacing.md,
  },
  headerSubtitle: {
    fontSize: fontSize.md,
    color: colors.surface,
    marginTop: spacing.sm,
    textAlign: 'center',
    opacity: 0.9,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  uploadSection: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  uploadBox: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
    padding: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 250,
  },
  uploadText: {
    fontSize: fontSize.lg,
    color: colors.textSecondary,
    marginTop: spacing.md,
    fontWeight: '600',
  },
  uploadSubtext: {
    fontSize: fontSize.sm,
    color: colors.textLight,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  imagePreviewContainer: {
    position: 'relative',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: colors.surface,
    elevation: 3,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  imagePreview: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  removeButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.round,
  },
  buttonContainer: {
    marginTop: spacing.md,
  },
  changeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  changeButtonText: {
    fontSize: fontSize.md,
    color: colors.secondary,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  featuresSection: {
    marginBottom: spacing.xl,
  },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: fontSize.md,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  featureDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  bottomBar: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    elevation: 8,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  analyzeButton: {
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  analyzeButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
  },
  analyzeButtonText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.surface,
    marginLeft: spacing.sm,
  },
});

export default HomeScreen;
