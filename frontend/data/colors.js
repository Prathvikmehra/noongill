// This file defines the color palette used across the entire Dastak application.
// It exports a plain JavaScript object containing hex color values.
// It is used by components and screens to maintain consistent styling and high contrast.

const colors = {
  background: '#F7F9FC',
  surface: '#FFFFFF',
  ink: '#14233B',
  muted: '#5B6B82',
  primary: '#1E4D8F',
  action: '#E8890C', // The one main button color
  onAction: '#14233B', // Dark ink text on amber background to ensure accessible contrast
  success: '#1C8255',
  danger: '#C0392B',
  dangerSurface: '#FDF2F2',
  border: '#E2E8F0',
};

export default colors;
