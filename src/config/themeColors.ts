export type Theme = 'light' | 'dark';

export interface ThemeColors {
  // Primary colors
  primary: string;
  primaryDark: string;
  primaryLight: string;
  
  // Secondary colors
  secondary: string;
  secondaryDark: string;
  secondaryLight: string;
  
  // Background colors
  background: string;
  backgroundSecondary: string;
  backgroundTertiary: string;
  
  // Text colors
  text: string;
  textSecondary: string;
  textTertiary: string;
  textInverse: string;
  
  // Border colors
  border: string;
  borderLight: string;
  
  // Accent colors
  accent: string;
  accentHover: string;
  
  // Status colors
  success: string;
  warning: string;
  error: string;
  info: string;
}

export const lightThemeColors: ThemeColors = {
  // Primary colors - richer, more vibrant blues
  primary: '#1e40af', // blue-800 - better contrast
  primaryDark: '#1e3a8a', // blue-900
  primaryLight: '#3b82f6', // blue-500
  
  // Secondary colors - richer purples
  secondary: '#7c3aed', // violet-600
  secondaryDark: '#6d28d9', // violet-700
  secondaryLight: '#8b5cf6', // violet-500
  
  // Background colors - softer, warmer whites
  background: '#fefefe', // slightly off-white for less eye strain
  backgroundSecondary: '#f8fafc', // slate-50 - softer than gray
  backgroundTertiary: '#f1f5f9', // slate-100 - better contrast
  
  // Text colors - darker for better readability
  text: '#0f172a', // slate-900 - very dark for excellent contrast
  textSecondary: '#334155', // slate-700 - good contrast on light backgrounds
  textTertiary: '#64748b', // slate-500 - readable but subtle
  textInverse: '#ffffff',
  
  // Border colors - more visible
  border: '#cbd5e1', // slate-300 - better visibility
  borderLight: '#e2e8f0', // slate-200
  
  // Accent colors
  accent: '#1e40af',
  accentHover: '#1e3a8a',
  
  // Status colors - more vibrant
  success: '#059669', // emerald-600
  warning: '#d97706', // amber-600
  error: '#dc2626', // red-600
  info: '#0284c7', // sky-600
};

export const darkThemeColors: ThemeColors = {
  // Primary colors
  primary: '#60a5fa', // blue-400
  primaryDark: '#3b82f6', // blue-500
  primaryLight: '#93c5fd', // blue-300
  
  // Secondary colors
  secondary: '#a78bfa', // purple-400
  secondaryDark: '#8b5cf6', // purple-500
  secondaryLight: '#c4b5fd', // purple-300
  
  // Background colors
  background: '#111827', // gray-900
  backgroundSecondary: '#1f2937', // gray-800
  backgroundTertiary: '#374151', // gray-700
  
  // Text colors
  text: '#f9fafb', // gray-50
  textSecondary: '#d1d5db', // gray-300
  textTertiary: '#9ca3af', // gray-400
  textInverse: '#111827',
  
  // Border colors
  border: '#374151', // gray-700
  borderLight: '#4b5563', // gray-600
  
  // Accent colors
  accent: '#60a5fa',
  accentHover: '#3b82f6',
  
  // Status colors
  success: '#34d399',
  warning: '#fbbf24',
  error: '#f87171',
  info: '#60a5fa',
};

export const getThemeColors = (theme: Theme): ThemeColors => {
  return theme === 'dark' ? darkThemeColors : lightThemeColors;
};

