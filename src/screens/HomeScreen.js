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
import LoadingOverlay from '../components/LoadingOverlay';
import { colors, spacing, borderRadius, fontSize, shadowStyles } from '../styles/colors';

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

  const handleScanBarcode = () => {
    navigation.navigate('BarcodeScanner');
  };

  return (
    <View style={styles.container}>
      <LoadingOverlay visible={loading} message="Processing..." />

      <LinearGradient
        colors={colors.gradient1}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <Ionicons name="nutrition" size={48} color={colors.surface} />
          <Text style={styles.headerTitle}>Food Health Analyzer</Text>
          <Text style={styles.headerSubtitle}>
            Scan, Analyze & Discover Healthy Options
          </Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose an Option</Text>

          <TouchableOpacity style={styles.optionCard} onPress={handleScanBarcode}>
            <LinearGradient
              colors={colors.gradient2}
              style={styles.cardGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.cardIconContainer}>
                <Ionicons name="barcode" size={40} color={colors.surface} />
              </View>
              <Text style={styles.cardTitle}>Scan Barcode</Text>
              <Text style={styles.cardDescription}>
                Use camera to scan product barcode
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.optionCard} onPress={showImageSourceOptions}>
            <LinearGradient
              colors={colors.gradient3}
              style={styles.cardGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.cardIconContainer}>
                <Ionicons name="image" size={40} color={colors.surface} />
              </View>
              <Text style={styles.cardTitle}>Upload Image</Text>
              <Text style={styles.cardDescription}>
                Upload product image from gallery or camera
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {selectedImage && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Selected Image</Text>
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: selectedImage }} style={styles.imagePreview} />
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => setSelectedImage(null)}
              >
                <Ionicons name="close-circle" size={32} color={colors.danger} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={styles.analyzeButton}
              onPress={() => {
                Alert.alert(
                  'Note',
                  'Image analysis is a mock feature. Please use the Barcode Scanner for full functionality.',
                  [
                    { text: 'OK', onPress: () => {} },
                  ]
                );
              }}
            >
              <LinearGradient
                colors={colors.gradient1}
                style={styles.analyzeButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Ionicons name="search" size={24} color={colors.surface} />
                <Text style={styles.analyzeButtonText}>Analyze Image</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How It Works</Text>

          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Scan or Upload</Text>
              <Text style={styles.stepDescription}>
                Use barcode scanner or upload product image
              </Text>
            </View>
          </View>

          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Analyze Health</Text>
              <Text style={styles.stepDescription}>
                Get health rating and nutritional analysis
              </Text>
            </View>
          </View>

          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Get Recommendations</Text>
              <Text style={styles.stepDescription}>
                Discover healthy dishes from Zomato & Swiggy
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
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
    textAlign: 'center',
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
  },
  section: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  optionCard: {
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadowStyles.medium,
  },
  cardGradient: {
    padding: spacing.xl,
    borderRadius: borderRadius.lg,
  },
  cardIconContainer: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.round,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  cardTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: spacing.sm,
  },
  cardDescription: {
    fontSize: fontSize.md,
    color: colors.surface,
    opacity: 0.9,
  },
  imagePreviewContainer: {
    position: 'relative',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: colors.surface,
    ...shadowStyles.medium,
  },
  imagePreview: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  removeButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.round,
  },
  analyzeButton: {
    marginTop: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadowStyles.large,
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
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.round,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  stepNumberText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.surface,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  stepDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 18,
  },
});

export default HomeScreen;
