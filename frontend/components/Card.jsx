// This file renders a rounded container card styled with the active theme surface and border.
// It uses View, StyleSheet, useMemo, and useColors from utils/ThemeContext.jsx.
// It is used on home and detail screens to clearly group information.

import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useColors } from '../utils/ThemeContext';

const makeStyles = (colors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 16,
      marginBottom: 16,
    },
  });

export default function Card({ children, style }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return <View style={[styles.card, style]}>{children}</View>;
}
