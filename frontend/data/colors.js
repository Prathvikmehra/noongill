// This file defines the light and dark colour palettes used across the Dastak app.
// Components never import this file directly; they read active colours via useColors().
// Only utils/ThemeContext.jsx and scripts/check-contrast.js import these two named exports.

export const lightColors = {
  background: '#F7F9FC',
  surface: '#FFFFFF',
  ink: '#14233B',
  muted: '#5B6B82',
  primary: '#1E4D8F',
  action: '#E8890C', // Main amber CTA background
  onAction: '#14233B', // Dark ink text on amber to maintain WCAG AA contrast
  success: '#1C8255',
  danger: '#C0392B',
  dangerSurface: '#FDF2F2',
  border: '#E2E8F0',
};

export const darkColors = {
  background: '#0B1320',
  surface: '#152238',
  ink: '#F1F5F9',
  muted: '#A9B8CC',
  primary: '#6FA0E0',
  action: '#E8890C',
  onAction: '#14233B',
  success: '#3DD598',
  danger: '#F07A6D',
  dangerSurface: '#3A1A1A',
  border: '#2A3B55',
};
