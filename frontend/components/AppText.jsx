// This file renders standardized typography text styled with active theme ink and script line heights.
// Hindi and Gujarati use at least 1.55x fontSize lineHeight so vowel marks never clip on Android.
// It uses Text from react-native, useColors, and useLanguage; it never disables font scaling.

import React, { useMemo } from 'react';
import { Text, StyleSheet } from 'react-native';
import { useColors } from '../utils/ThemeContext';
import { useLanguage } from '../utils/LanguageContext';

const SIZES = {
  hero: 28,
  title: 22,
  subtitle: 18,
  body: 16,
  caption: 14,
};

function lineFor(fontSize, factor) {
  return Math.ceil(fontSize * factor);
}

const makeStyles = (colors, factor) =>
  StyleSheet.create({
    base: { color: colors.ink },
    hero: { fontSize: SIZES.hero, lineHeight: lineFor(SIZES.hero, factor) },
    title: {
      fontSize: SIZES.title,
      lineHeight: lineFor(SIZES.title, factor),
      fontWeight: '700',
    },
    subtitle: {
      fontSize: SIZES.subtitle,
      lineHeight: lineFor(SIZES.subtitle, factor),
    },
    body: { fontSize: SIZES.body, lineHeight: lineFor(SIZES.body, factor) },
    caption: {
      fontSize: SIZES.caption,
      lineHeight: lineFor(SIZES.caption, factor),
    },
    bold: { fontWeight: '700' },
  });

export default function AppText({
  size = 'body',
  color,
  bold,
  style,
  accessibilityRole,
  children,
  ...props
}) {
  const colors = useColors();
  const { language } = useLanguage();
  const factor = language === 'hi' || language === 'gu' ? 1.55 : 1.35;
  const styles = useMemo(() => makeStyles(colors, factor), [colors, factor]);
  const sizeStyle = styles[size] || styles.body;
  const textColor = color ? { color } : null;
  const fontWeight = bold ? styles.bold : null;
  const role =
    accessibilityRole ??
    (size === 'title' || size === 'hero' ? 'header' : undefined);

  return (
    <Text
      accessibilityRole={role}
      style={[styles.base, sizeStyle, textColor, fontWeight, style]}
      {...props}
    >
      {children}
    </Text>
  );
}
