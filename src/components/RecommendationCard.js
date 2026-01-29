import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, fontSize, shadowStyles } from '../styles/colors';

const RecommendationCard = ({ recommendation }) => {
  const getSourceColor = () => {
    if (recommendation.source.includes('Zomato')) {
      return ['#E23744', '#F75B66'];
    } else if (recommendation.source.includes('Swiggy')) {
      return ['#FC8019', '#FFA052'];
    }
    return colors.gradient3;
  };

  return (
    <LinearGradient
      colors={getSourceColor()}
      style={styles.card}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.name}>{recommendation.name}</Text>
          <Text style={styles.source}>{recommendation.source}</Text>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>₹{recommendation.price}</Text>
        </View>
      </View>

      <Text style={styles.description}>{recommendation.description}</Text>

      <View style={styles.footer}>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={16} color="#FFD700" />
          <Text style={styles.rating}>{recommendation.rating}</Text>
        </View>

        <View style={styles.tags}>
          {recommendation.tags.slice(0, 3).map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadowStyles.medium,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  titleContainer: {
    flex: 1,
    marginRight: spacing.sm,
  },
  name: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: spacing.xs,
  },
  source: {
    fontSize: fontSize.sm,
    color: colors.surface,
    opacity: 0.9,
  },
  priceContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
  },
  price: {
    fontSize: fontSize.md,
    fontWeight: 'bold',
    color: colors.surface,
  },
  description: {
    fontSize: fontSize.sm,
    color: colors.surface,
    lineHeight: 20,
    marginBottom: spacing.md,
    opacity: 0.95,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  rating: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.surface,
    marginLeft: spacing.xs,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
  },
  tag: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    marginLeft: spacing.xs,
  },
  tagText: {
    fontSize: fontSize.xs,
    color: colors.surface,
    fontWeight: '600',
  },
});

export default RecommendationCard;
