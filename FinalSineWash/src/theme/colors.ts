// Shine Car Wash - Theme & Color Palette
export const colors = {
  // Primary brand colors
  primary: '#0EA5E9',         // Sky Blue
  primaryDark: '#0284C7',
  primaryLight: '#38BDF8',
  secondary: '#06B6D4',       // Cyan
  accent: '#F59E0B',          // Amber

  // Semantic colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // Membership tier colors
  silver: '#94A3B8',
  gold: '#F59E0B',
  platinum: '#A855F7',

  // Neutrals
  white: '#FFFFFF',
  black: '#000000',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F5F9',
  border: '#E2E8F0',
  divider: '#F1F5F9',

  // Gray scale (extended)
  gray50: '#F8FAFC',
  gray100: '#F1F5F9',
  gray200: '#E2E8F0',
  gray300: '#CBD5E1',
  gray400: '#94A3B8',
  gray500: '#64748B',
  gray600: '#475569',
  gray700: '#334155',
  gray800: '#1E293B',
  gray900: '#0F172A',

  // Text
  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  textInverse: '#FFFFFF',

  // Gradients (for LinearGradient-style use)
  gradientPrimary: ['#0EA5E9', '#0284C7'] as const,
  gradientSecondary: ['#06B6D4', '#0891B2'] as const,
  gradientAccent: ['#F59E0B', '#D97706'] as const,
  gradientDark: ['#0F172A', '#1E293B'] as const,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const fontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
};

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

export const shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
};

// Convenient uppercase alias for screens that prefer ALL_CAPS imports
export const COLORS = colors;

export const GRADIENTS = {
  primary: ['#0EA5E9', '#0284C7'],
  secondary: ['#06B6D4', '#0891B2'],
  accent: ['#F59E0B', '#D97706'],
  success: ['#10B981', '#059669'],
  warning: ['#F59E0B', '#D97706'],
  error: ['#EF4444', '#DC2626'],
  dark: ['#0F172A', '#1E293B'],
  silver: ['#94A3B8', '#CBD5E1'],
  gold: ['#F59E0B', '#FBBF24'],
  platinum: ['#A855F7', '#7C3AED'],
};
