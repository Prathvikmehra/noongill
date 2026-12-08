// This file renders primary (amber action) and quiet interactive buttons using theme colours.
// It uses TouchableOpacity, useMemo, AppText, and useColors with minimum 48dp touch height.
// Used across forms and detail screens as the standard button component.

import React, { useMemo } from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';

const makeStyles = (colors) =>
  StyleSheet.create({
    base: {
      minHeight: 48,
      borderRadius: 12,
      alignItems: 'stretch',
      justifyContent: 'center',
      paddingVertical: 12,
      paddingHorizontal: 20,
      marginTop: 8,
    },
    primaryButton: { backgroundColor: colors.action },
    quietButton: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    // Stretch text across full button width instead of shrink-wrapping on Android fonts.
    buttonText: { alignSelf: 'stretch', textAlign: 'center' },
    disabled: { opacity: 0.5 },
  });

export default function Button({
  title,
  onPress,
  variant = 'primary',
  style,
  disabled,
  onLabelLayout,
  onTextLayout,
}) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const isPrimary = variant === 'primary';
  const containerStyle = isPrimary ? styles.primaryButton : styles.quietButton;
  const textColor = isPrimary ? colors.onAction : colors.primary;

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={{ disabled: Boolean(disabled) }}
      activeOpacity={0.8}
      disabled={disabled}
      onPress={onPress}
      style={[styles.base, containerStyle, disabled && styles.disabled, style]}
    >
      <AppText
        bold
        color={textColor}
        onLayout={onLabelLayout}
        onTextLayout={onTextLayout}
        size="body"
        style={styles.buttonText}
      >
        {title}
      </AppText>
    </TouchableOpacity>
  );
}
