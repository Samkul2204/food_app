// Pastel theme colors
export const colors = {
  // Primary pastel colors
  primary: '#FFB5C5',      // Pastel Pink
  secondary: '#B4D8E7',    // Pastel Blue
  accent: '#C5E1A5',       // Pastel Green

  // Status colors
  success: '#A7F3D0',      // Pastel Green
  warning: '#FDE68A',      // Pastel Yellow
  danger: '#FECACA',       // Pastel Red
  info: '#BAE6FD',         // Pastel Sky Blue

  // Background and surface
  background: '#FFF9FA',   // Very light pink background
  surface: '#FFFFFF',      // White
  surfaceLight: '#F8F9FA', // Light gray
  surfaceDark: '#F0F0F0',

  // Text colors
  textPrimary: '#374151',  // Dark gray
  textSecondary: '#6B7280', // Medium gray
  textLight: '#9CA3AF',    // Light gray

  // Borders and shadows
  border: '#E5E7EB',
  shadow: '#00000010',
  shadowDark: '#00000020',

  // Gradients
  gradient1: ['#FFB5C5', '#FFD6E0'],      // Pink gradient
  gradient2: ['#B4D8E7', '#CBE7F5'],      // Blue gradient
  gradient3: ['#C5E1A5', '#D4EDDA'],      // Green gradient
  gradient4: ['#FDE68A', '#FEEBC8'],      // Yellow gradient
  gradient5: ['#FECACA', '#FECDD3'],      // Red gradient
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  round: 50,
};

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 24,
  xxl: 32,
};

export const shadowStyles = {
  small: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  large: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
};
