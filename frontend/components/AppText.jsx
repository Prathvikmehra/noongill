// This file renders standardized typography text across the whole application.
// It uses Text from react-native and theme colors from colors.js.
// It is used by all screens and components to display accessible, scalable text.

import React from 'react';
import { Text, StyleSheet } from 'react-native';
import colors from '../data/colors';

// Four standard font sizes ensure strong readability for all users.
// We never disable font scaling so system accessibility settings always work.
export default function AppText({
  size = 'body',
  color,
  bold,
  style,
  children,
  ...props
}) {
  const sizeStyle = styles[size] || styles.body;
  const textColor = color ? { color } : null;
  const fontWeight = bold ? styles.bold : null;

  return (
    <Text
      style={[styles.base, sizeStyle, textColor, fontWeight, style]}
      {...props}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    color: colors.ink,
  },
  hero: {
    fontSize: 28,
    lineHeight: 36,
  },
  title: {
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 18,
    lineHeight: 26,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
  },
  bold: {
    fontWeight: '700',
  },
});
