// This file renders standardized typography text styled with active theme ink colour.
// It uses Text from react-native, useMemo, and useColors; it never disables font scaling.
// It is used by all screens and components across Fix, Find, and Settings.

import React, { useMemo } from 'react';
import { Text, StyleSheet } from 'react-native';
import { useColors } from '../utils/ThemeContext';

const makeStyles = (colors) =>
  StyleSheet.create({
    base: { color: colors.ink },
    hero: { fontSize: 28, lineHeight: 36 },
    title: { fontSize: 22, lineHeight: 30, fontWeight: '700' },
    subtitle: { fontSize: 18, lineHeight: 26 },
    body: { fontSize: 16, lineHeight: 24 },
    bold: { fontWeight: '700' },
  });

export default function AppText({
  size = 'body',
  color,
  bold,
  style,
  children,
  ...props
}) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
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
