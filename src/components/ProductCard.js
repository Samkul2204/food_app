import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, fontSize, shadowStyles } from '../styles/colors';
import HealthBadge from './HealthBadge';
import StarRating from './StarRating';

const ProductCard = ({ product }) => {
  return (
    <LinearGradient
      colors={colors.gradient1}
      style={styles.card}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.header}>
        <Text style={styles.productName}>{product.productName}</Text>
        <View style={styles.badgeContainer}>
          <HealthBadge status={product.healthyStatus} />
        </View>
      </View>

      <View style={styles.ratingContainer}>
        <StarRating rating={product.rating} size={28} />
        <Text style={styles.ratingText}>{product.rating}/5</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.nutritionGrid}>
        <View style={styles.nutritionItem}>
          <View style={styles.nutritionIconContainer}>
            <Ionicons name="water" size={20} color={colors.textSecondary} />
          </View>
          <Text style={styles.nutritionLabel}>Fat</Text>
          <Text style={styles.nutritionValue}>{product.nutrition.fat}g</Text>
        </View>

        <View style={styles.nutritionItem}>
          <View style={styles.nutritionIconContainer}>
            <Ionicons name="restaurant" size={20} color={colors.textSecondary} />
          </View>
          <Text style={styles.nutritionLabel}>Sodium</Text>
          <Text style={styles.nutritionValue}>{product.nutrition.sodium}mg</Text>
        </View>

        <View style={styles.nutritionItem}>
          <View style={styles.nutritionIconContainer}>
            <Ionicons name="leaf" size={20} color={colors.textSecondary} />
          </View>
          <Text style={styles.nutritionLabel}>Fiber</Text>
          <Text style={styles.nutritionValue}>{product.nutrition.fiber}g</Text>
        </View>

        <View style={styles.nutritionItem}>
          <View style={styles.nutritionIconContainer}>
            <Ionicons name="flask" size={20} color={colors.textSecondary} />
          </View>
          <Text style={styles.nutritionLabel}>Additives</Text>
          <Text style={styles.nutritionValue}>{product.nutrition.additives}</Text>
        </View>
      </View>

      <View style={styles.messageContainer}>
        <Ionicons name="information-circle" size={16} color={colors.surface} />
        <Text style={styles.messageText}>{product.message}</Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadowStyles.large,
  },
  header: {
    marginBottom: spacing.md,
  },
  productName: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: spacing.sm,
  },
  badgeContainer: {
    alignSelf: 'flex-start',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  ratingText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.surface,
    marginLeft: spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: spacing.md,
  },
  nutritionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.md,
  },
  nutritionItem: {
    width: '50%',
    marginBottom: spacing.md,
    alignItems: 'center',
  },
  nutritionIconContainer: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.round,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  nutritionLabel: {
    fontSize: fontSize.sm,
    color: colors.surface,
    opacity: 0.9,
    marginBottom: spacing.xs,
  },
  nutritionValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.surface,
  },
  messageContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  messageText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.surface,
    marginLeft: spacing.sm,
    lineHeight: 18,
  },
});

export default ProductCard;
