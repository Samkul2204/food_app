import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, spacing } from '../styles/colors';

const HealthBadge = ({ status }) => {
  const getStatusConfig = () => {
    const statusLower = status?.toLowerCase() || '';

    if (statusLower.includes('healthy')) {
      return {
        emoji: '😊',
        bgColor: colors.success,
        textColor: '#065F46',
      };
    } else if (statusLower.includes('unhealthy')) {
      return {
        emoji: '😟',
        bgColor: colors.danger,
        textColor: '#991B1B',
      };
    } else {
      return {
        emoji: '😐',
        bgColor: colors.warning,
        textColor: '#92400E',
      };
    }
  };

  const config = getStatusConfig();

  return (
    <View style={[styles.badge, { backgroundColor: config.bgColor }]}>
      <Text style={styles.emoji}>{config.emoji}</Text>
      <Text style={[styles.text, { color: config.textColor }]}>{status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignSelf: 'flex-start',
  },
  emoji: {
    fontSize: 20,
    marginRight: spacing.sm,
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HealthBadge;
