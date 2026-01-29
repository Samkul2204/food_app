import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import RatingCard from '../components/RatingCard';
import AlternativeCard from '../components/AlternativeCard';
import DishCard from '../components/DishCard';
import LoadingOverlay from '../components/LoadingOverlay';
import { fetchAlternatives, fetchDishSuggestions } from '../services/productService';
import { colors, spacing, borderRadius, fontSize } from '../styles/colors';

const ResultsScreen = ({ route, navigation }) => {
  const { productData, imageUri } = route.params;
  const [alternatives, setAlternatives] = useState([]);
  const [dishes, setDishes] = useState({ zomato: [], swiggy: [] });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('ratings');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [altData, dishData] = await Promise.all([
        fetchAlternatives(productData.key),
        fetchDishSuggestions(productData.key),
      ]);
      
      setAlternatives(altData);
      setDishes(dishData);
      setLoading(false);
    } catch (error) {
      console.error('Error loading data:', error);
      setLoading(false);
    }
  };

  const renderRatingsTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.nutritionCard}>
        <Text style={styles.cardTitle}>Nutritional Information</Text>
        <View style={styles.nutritionGrid}>
          {Object.entries(productData.nutritionInfo).map(([key, value]) => (
            <View key={key} style={styles.nutritionItem}>
              <Text style={styles.nutritionLabel}>
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </Text>
              <Text style={styles.nutritionValue}>{value}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.ratingsContainer}>
        <RatingCard
          title="Health Score"
          score={productData.healthScore}
          maxScore={10}
          icon="fitness"
          gradient={colors.gradient3}
        />
        <RatingCard
          title="Popularity Score"
          score={productData.popularityScore}
          maxScore={10}
          icon="trending-up"
          gradient={colors.gradient2}
        />
        <RatingCard
          title="Overall Rating"
          score={productData.overallRating}
          maxScore={10}
          icon="star"
          gradient={colors.gradient1}
        />
      </View>

      <View style={styles.prosConsContainer}>
        <View style={styles.prosCard}>
          <View style={styles.prosConsHeader}>
            <Ionicons name="checkmark-circle" size={24} color={colors.success} />
            <Text style={styles.prosConsTitle}>Pros</Text>
          </View>
          {productData.pros.map((pro, index) => (
            <View key={index} style={styles.listItem}>
              <Ionicons name="checkmark" size={16} color={colors.success} />
              <Text style={styles.listItemText}>{pro}</Text>
            </View>
          ))}
        </View>

        <View style={styles.consCard}>
          <View style={styles.prosConsHeader}>
            <Ionicons name="close-circle" size={24} color={colors.danger} />
            <Text style={styles.prosConsTitle}>Cons</Text>
          </View>
          {productData.cons.map((con, index) => (
            <View key={index} style={styles.listItem}>
              <Ionicons name="close" size={16} color={colors.danger} />
              <Text style={styles.listItemText}>{con}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );

  const renderAlternativesTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.sectionHeader}>
        <Ionicons name="leaf" size={28} color={colors.success} />
        <Text style={styles.sectionTitle}>Healthier Alternatives</Text>
      </View>
      <Text style={styles.sectionDescription}>
        Consider these better options for your health
      </Text>
      {alternatives.map((alt, index) => (
        <AlternativeCard key={index} alternative={alt} />
      ))}
    </View>
  );

  const renderDishesTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.sectionHeader}>
        <Ionicons name="restaurant" size={28} color={colors.accent} />
        <Text style={styles.sectionTitle}>Food Pairings</Text>
      </View>
      <Text style={styles.sectionDescription}>
        Dishes that complement your product
      </Text>

      <View style={styles.dishSection}>
        <View style={styles.dishSectionHeader}>
          <Text style={styles.dishSectionTitle}>From Zomato</Text>
          <View style={[styles.platformBadge, { backgroundColor: '#E23744' }]}>
            <Text style={styles.platformBadgeText}>{dishes.zomato.length} dishes</Text>
          </View>
        </View>
        {dishes.zomato.map((dish, index) => (
          <DishCard key={`zomato-${index}`} dish={dish} platform="zomato" />
        ))}
      </View>

      <View style={styles.dishSection}>
        <View style={styles.dishSectionHeader}>
          <Text style={styles.dishSectionTitle}>From Swiggy</Text>
          <View style={[styles.platformBadge, { backgroundColor: '#FC8019' }]}>
            <Text style={styles.platformBadgeText}>{dishes.swiggy.length} dishes</Text>
          </View>
        </View>
        {dishes.swiggy.map((dish, index) => (
          <DishCard key={`swiggy-${index}`} dish={dish} platform="swiggy" />
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <LoadingOverlay visible={loading} message="Loading recommendations..." />
      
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

        <View style={styles.productHeader}>
          <Image source={{ uri: imageUri }} style={styles.productImage} />
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{productData.name}</Text>
            <Text style={styles.productCategory}>{productData.category}</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'ratings' && styles.activeTab]}
          onPress={() => setActiveTab('ratings')}
        >
          <Ionicons
            name="analytics"
            size={20}
            color={activeTab === 'ratings' ? colors.primary : colors.textLight}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'ratings' && styles.activeTabText,
            ]}
          >
            Ratings
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'alternatives' && styles.activeTab]}
          onPress={() => setActiveTab('alternatives')}
        >
          <Ionicons
            name="leaf"
            size={20}
            color={activeTab === 'alternatives' ? colors.primary : colors.textLight}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'alternatives' && styles.activeTabText,
            ]}
          >
            Alternatives
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'dishes' && styles.activeTab]}
          onPress={() => setActiveTab('dishes')}
        >
          <Ionicons
            name="restaurant"
            size={20}
            color={activeTab === 'dishes' ? colors.primary : colors.textLight}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'dishes' && styles.activeTabText,
            ]}
          >
            Dishes
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {activeTab === 'ratings' && renderRatingsTab()}
        {activeTab === 'alternatives' && renderAlternativesTab()}
        {activeTab === 'dishes' && renderDishesTab()}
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
    marginBottom: spacing.md,
  },
  productHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    borderWidth: 3,
    borderColor: colors.surface,
  },
  productInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  productName: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: spacing.xs,
  },
  productCategory: {
    fontSize: fontSize.md,
    color: colors.surface,
    opacity: 0.9,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontSize: fontSize.sm,
    color: colors.textLight,
    marginLeft: spacing.xs,
    fontWeight: '600',
  },
  activeTabText: {
    color: colors.primary,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  tabContent: {
    paddingBottom: spacing.xl,
  },
  nutritionCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.lg,
    elevation: 3,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  cardTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  nutritionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.sm,
  },
  nutritionItem: {
    width: '50%',
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  nutritionLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  nutritionValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  ratingsContainer: {
    marginBottom: spacing.lg,
  },
  prosConsContainer: {
    flexDirection: 'row',
    marginHorizontal: -spacing.sm,
  },
  prosCard: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginHorizontal: spacing.sm,
    borderLeftWidth: 4,
    borderLeftColor: colors.success,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  consCard: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginHorizontal: spacing.sm,
    borderLeftWidth: 4,
    borderLeftColor: colors.danger,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  prosConsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  prosConsTitle: {
    fontSize: fontSize.md,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginLeft: spacing.sm,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  listItemText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
    flex: 1,
    lineHeight: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginLeft: spacing.sm,
  },
  sectionDescription: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  dishSection: {
    marginBottom: spacing.xl,
  },
  dishSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  dishSectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  platformBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.round,
  },
  platformBadgeText: {
    fontSize: fontSize.xs,
    fontWeight: 'bold',
    color: colors.surface,
  },
});

export default ResultsScreen;
