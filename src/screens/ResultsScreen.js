import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors, spacing, borderRadius, fontSize, shadowStyles } from '../styles/colors';
import ProductCard from '../components/ProductCard';
import RecommendationCard from '../components/RecommendationCard';
import LoadingOverlay from '../components/LoadingOverlay';
import { analyzeFoodByBarcode } from '../services/barcodeService';
import { getRecommendations } from '../services/recommendationService';

const Tab = createBottomTabNavigator();

const ResultsTab = ({ product }) => {
  return (
    <ScrollView
      style={styles.tabContent}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <ProductCard product={product} />

      <View style={styles.infoCard}>
        <View style={styles.infoHeader}>
          <Ionicons name="information-circle" size={24} color={colors.primary} />
          <Text style={styles.infoTitle}>Product Information</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Category:</Text>
          <Text style={styles.infoValue}>{product.category}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Manufacturer:</Text>
          <Text style={styles.infoValue}>{product.manufacturer}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Barcode:</Text>
          <Text style={styles.infoValue}>{product.barcode}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const RecommendationsTab = ({ recommendations, loading, priceFilter, onPriceFilter }) => {
  return (
    <View style={styles.tabContent}>
      <ScrollView
        style={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.filterContainer}>
          <Text style={styles.filterTitle}>Filter by Price:</Text>
          <View style={styles.filterButtons}>
            <TouchableOpacity
              style={[
                styles.filterButton,
                priceFilter === null && styles.filterButtonActive,
              ]}
              onPress={() => onPriceFilter(null)}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  priceFilter === null && styles.filterButtonTextActive,
                ]}
              >
                All
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.filterButton,
                priceFilter === 100 && styles.filterButtonActive,
              ]}
              onPress={() => onPriceFilter(100)}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  priceFilter === 100 && styles.filterButtonTextActive,
                ]}
              >
                ₹100
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.filterButton,
                priceFilter === 200 && styles.filterButtonActive,
              ]}
              onPress={() => onPriceFilter(200)}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  priceFilter === 200 && styles.filterButtonTextActive,
                ]}
              >
                ₹200
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <LoadingOverlay visible={loading} message="Loading recommendations..." />

        {recommendations.length === 0 && !loading ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="restaurant-outline" size={64} color={colors.textLight} />
            <Text style={styles.emptyText}>No recommendations found</Text>
            <Text style={styles.emptySubtext}>Try adjusting the price filter</Text>
          </View>
        ) : (
          recommendations.map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))
        )}
      </ScrollView>
    </View>
  );
};

const ResultsScreen = ({ route, navigation }) => {
  const { barcode } = route.params;
  const [product, setProduct] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [priceFilter, setPriceFilter] = useState(null);
  const [recommendationsLoading, setRecommendationsLoading] = useState(false);

  useEffect(() => {
    loadProductData();
    loadRecommendations();
  }, [barcode]);

  useEffect(() => {
    if (product) {
      loadRecommendations();
    }
  }, [priceFilter]);

  const loadProductData = async () => {
    try {
      setLoading(true);
      const response = await analyzeFoodByBarcode(barcode);

      if (response.success) {
        setProduct(response.data);
      } else {
        Alert.alert('Not Found', response.message || 'Product not found');
        navigation.goBack();
      }
    } catch (error) {
      Alert.alert('Error', error.message);
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const loadRecommendations = async () => {
    try {
      setRecommendationsLoading(true);
      const response = await getRecommendations(priceFilter);

      if (response.success) {
        setRecommendations(response.data);
      }
    } catch (error) {
      console.error('Error loading recommendations:', error);
    } finally {
      setRecommendationsLoading(false);
    }
  };

  if (loading || !product) {
    return <LoadingOverlay visible={true} message="Analyzing product..." />;
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={colors.gradient1}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={colors.surface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Analysis Results</Text>
      </LinearGradient>

      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textLight,
          tabBarLabelStyle: styles.tabLabel,
        }}
      >
        <Tab.Screen
          name="Results"
          options={{
            tabBarLabel: 'Results',
            tabBarIcon: ({ color }) => (
              <Ionicons name="analytics" size={24} color={color} />
            ),
          }}
        >
          {() => <ResultsTab product={product} />}
        </Tab.Screen>
        <Tab.Screen
          name="Recommendations"
          options={{
            tabBarLabel: 'Recommendations',
            tabBarIcon: ({ color }) => (
              <Ionicons name="restaurant" size={24} color={color} />
            ),
          }}
        >
          {() => (
            <RecommendationsTab
              recommendations={recommendations}
              loading={recommendationsLoading}
              priceFilter={priceFilter}
              onPriceFilter={setPriceFilter}
            />
          )}
        </Tab.Screen>
      </Tab.Navigator>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: spacing.xxl + spacing.md,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.round,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  headerTitle: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.surface,
    marginLeft: spacing.sm,
  },
  tabBar: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    height: 60,
    paddingBottom: spacing.xs,
  },
  tabLabel: {
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  tabContent: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginTop: spacing.lg,
    ...shadowStyles.medium,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  infoTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginLeft: spacing.sm,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoLabel: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  filterContainer: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadowStyles.medium,
  },
  filterTitle: {
    fontSize: fontSize.md,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  filterButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  filterButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceLight,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  filterButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterButtonText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  filterButtonTextActive: {
    color: colors.surface,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
  emptySubtext: {
    fontSize: fontSize.md,
    color: colors.textLight,
    marginTop: spacing.xs,
  },
});

export default ResultsScreen;
