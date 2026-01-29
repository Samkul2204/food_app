import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, fontSize } from '../styles/colors';
import { Ionicons } from '@expo/vector-icons';

const AlternativeCard = ({ alternative }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.name}>{alternative.name}</Text>
        <View style={styles.scoreContainer}>
          <Ionicons name="fitness" size={16} color={colors.success} />
          <Text style={styles.score}>{alternative.healthScore}/10</Text>
        </View>
      </View>
      
      <Text style={styles.reason}>{alternative.reason}</Text>
      
      <View style={styles.footer}>
        <View style={styles.priceContainer}>
          <Ionicons name="pricetag" size={14} color={colors.accent} />
          <Text style={styles.price}>{alternative.price}</Text>
        </View>
        <Text style={styles.availability}>{alternative.availability}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.success,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  name: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    flex: 1,
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.round,
  },
  score: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.success,
    marginLeft: spacing.xs,
  },
  reason: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  availability: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    flex: 1,
    textAlign: 'right',
  },
});

export default AlternativeCard;
