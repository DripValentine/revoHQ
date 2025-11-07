export const colors = {
  // Primary brand colors from logo
  primary: '#2563EB', // Blue from logo
  primaryDark: '#1E40AF', // Darker blue
  secondary: '#64748B', // Gray accent
  
  // Background colors
  background: '#F8FAFC', // Light background
  surface: '#FFFFFF', // White surface
  card: '#F1F5F9', // Light gray for cards
  
  // Text colors
  text: '#1E293B', // Dark text
  textSecondary: '#64748B', // Secondary text
  textLight: '#FFFFFF', // White text
  
  // Status colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
  
  // Gradients
  gradientPrimary: ['#2563EB', '#1E40AF'],
  gradientSecondary: ['#64748B', '#475569'],
  
  // Border colors
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  
  // Shadow colors
  shadow: '#00000010',
  shadowDark: '#00000020',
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
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  round: 9999,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold' as const,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold' as const,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
  },
  body: {
    fontSize: 16,
    fontWeight: 'normal' as const,
  },
  caption: {
    fontSize: 12,
    fontWeight: 'normal' as const,
  },
};