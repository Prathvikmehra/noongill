// This file renders the primary and quiet interactive buttons in the app.
// It uses TouchableOpacity from react-native and AppText from AppText.jsx.
// It is used by forms and action screens to provide large, accessible tap targets.

import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import AppText from './AppText';
import colors from '../data/colors';

export default function Button({
  title,
  onPress,
  variant = 'primary',
  style,
  disabled,
}) {
  // A primary button uses the amber action color; quiet uses a subtle bordered style
  const isPrimary = variant === 'primary';
  const containerStyle = isPrimary ? styles.primaryButton : styles.quietButton;
  const textColor = isPrimary ? colors.onAction : colors.primary;

  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.8}
      disabled={disabled}
      onPress={onPress}
      style={[styles.base, containerStyle, disabled && styles.disabled, style]}
    >
      <AppText bold color={textColor} size="body" style={styles.buttonText}>
        {title}
      </AppText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginTop: 8,
  },
  primaryButton: {
    backgroundColor: colors.action,
  },
  quietButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  buttonText: {
    textAlign: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});
