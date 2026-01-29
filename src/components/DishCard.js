import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, fontSize } from '../styles/colors';
import { Ionicons } from '@expo/vector-icons';

const DishCard = ({ dish, platform }) => {
  const platformColor = platform === 'zomato' ? '#E23744' : '#FC8019';
  
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Text style={styles.emoji}>{dish.image}</Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.dishName} numberOfLines={1}>{dish.name}</Text>
          <View style={[styles.platformBadge, { backgroundColor: platformColor }]}>
            <Text style={styles.platformText}>{platform.toUpperCase()}</Text>
          </View>
        </View>
        
        <Text style={styles.restaurant} numberOfLines={1}>
          <Ionicons name="restaurant" size={12} color={colors.textSecondary} />
          {' '}{dish.restaurant}
        </Text>
        
        <Text style={styles.description} numberOfLines={2}>{dish.description}</Text>
        
        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <Ionicons name="cash" size={16} color={colors.accent} />
            <Text style={styles.price}>{dish.priceRange}</Text>
          </View>
          
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={14} color={colors.warning} />
            <Text style={styles.rating}>{dish.rating}</Text>
          </View>
        </View>
        
        <View style={styles.complementContainer}>
          <Ionicons name="information-circle" size={14} color={colors.primary} />
          <Text style={styles.complement}>{dish.complement}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    flexDirection: 'row',
  },
  imageContainer: {
    width: 80,
    height: '100%',
    backgroundColor: colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 40,
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  dishName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    flex: 1,
    marginRight: spacing.sm,
  },
  platformBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  platformText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.surface,
  },
  restaurant: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 18,
    marginBottom: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.accent,
    marginLeft: spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.round,
  },
  rating: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginLeft: 4,
  },
  complementContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surfaceLight,
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  complement: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
    flex: 1,
    lineHeight: 16,
  },
});

export default DishCard;
