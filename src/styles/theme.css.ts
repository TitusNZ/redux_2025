import { createTheme, createThemeContract, globalStyle } from '@vanilla-extract/css';

/**
 * Theme Contract
 * 
 * Defines the structure of theme tokens that both light and dark themes must implement.
 * This ensures type-safety when using theme variables.
 */
export const vars = createThemeContract({
  colors: {
    // Background colors
    background: null,
    backgroundSecondary: null,
    backgroundTertiary: null,
    
    // Surface colors (cards, containers)
    surface: null,
    surfaceHover: null,
    
    // Text colors
    text: null,
    textSecondary: null,
    textMuted: null,
    
    // Primary palette
    primary50: null,
    primary100: null,
    primary500: null,
    primary600: null,
    primary700: null,
    primary900: null,
    
    // Accent palette
    accent100: null,
    accent400: null,
    accent500: null,
    accent600: null,
    
    // Border colors
    border: null,
    borderLight: null,
    
    // Semantic
    success: null,
    error: null,
    warning: null,
  },
  
  space: {
    none: null,
    xs: null,
    sm: null,
    md: null,
    lg: null,
    xl: null,
    '2xl': null,
    '3xl': null,
  },
  
  fontSize: {
    xs: null,
    sm: null,
    base: null,
    lg: null,
    xl: null,
    '2xl': null,
    '3xl': null,
    '4xl': null,
  },
  
  fontWeight: {
    normal: null,
    medium: null,
    semibold: null,
    bold: null,
  },
  
  borderRadius: {
    none: null,
    sm: null,
    md: null,
    lg: null,
    xl: null,
    full: null,
  },
  
  shadow: {
    sm: null,
    md: null,
    lg: null,
  },
  
  transition: {
    fast: null,
    normal: null,
    slow: null,
  },
});

/**
 * Light Theme
 * 
 * Clean, bright theme with blue primary colors.
 */
export const lightTheme = createTheme(vars, {
  colors: {
    // Background colors
    background: '#f9fafb',
    backgroundSecondary: '#f3f4f6',
    backgroundTertiary: '#e5e7eb',
    
    // Surface colors
    surface: '#ffffff',
    surfaceHover: '#f9fafb',
    
    // Text colors
    text: '#111827',
    textSecondary: '#374151',
    textMuted: '#6b7280',
    
    // Primary palette (Blue)
    primary50: '#eff6ff',
    primary100: '#dbeafe',
    primary500: '#3b82f6',
    primary600: '#2563eb',
    primary700: '#1d4ed8',
    primary900: '#1e3a8a',
    
    // Accent palette (Purple)
    accent100: '#f3e8ff',
    accent400: '#e879f9',
    accent500: '#d946ef',
    accent600: '#c026d3',
    
    // Border colors
    border: '#e5e7eb',
    borderLight: '#f3f4f6',
    
    // Semantic
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
  },
  
  space: {
    none: '0',
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
  },
  
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
  },
  
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  
  borderRadius: {
    none: '0',
    sm: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    full: '9999px',
  },
  
  shadow: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  },
  
  transition: {
    fast: '150ms ease',
    normal: '200ms ease',
    slow: '300ms ease',
  },
});

/**
 * Dark Theme
 * 
 * Sleek, modern dark theme with vibrant accents.
 */
export const darkTheme = createTheme(vars, {
  colors: {
    // Background colors
    background: '#0f172a',
    backgroundSecondary: '#1e293b',
    backgroundTertiary: '#334155',
    
    // Surface colors
    surface: '#1e293b',
    surfaceHover: '#334155',
    
    // Text colors
    text: '#f1f5f9',
    textSecondary: '#cbd5e1',
    textMuted: '#94a3b8',
    
    // Primary palette (Cyan/Blue)
    primary50: '#ecfeff',
    primary100: '#cffafe',
    primary500: '#06b6d4',
    primary600: '#0891b2',
    primary700: '#0e7490',
    primary900: '#164e63',
    
    // Accent palette (Pink/Magenta)
    accent100: '#fce7f3',
    accent400: '#f472b6',
    accent500: '#ec4899',
    accent600: '#db2777',
    
    // Border colors
    border: '#334155',
    borderLight: '#475569',
    
    // Semantic
    success: '#34d399',
    error: '#f87171',
    warning: '#fbbf24',
  },
  
  space: {
    none: '0',
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
  },
  
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
  },
  
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  
  borderRadius: {
    none: '0',
    sm: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    full: '9999px',
  },
  
  shadow: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.3)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.4), 0 2px 4px -2px rgb(0 0 0 / 0.3)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.4), 0 4px 6px -4px rgb(0 0 0 / 0.3)',
  },
  
  transition: {
    fast: '150ms ease',
    normal: '200ms ease',
    slow: '300ms ease',
  },
});

// Global styles for smooth theme transitions
globalStyle('body', {
  transition: 'background-color 0.3s ease, color 0.3s ease',
});
