// This file renders a rounded container card used to group related content.
// It uses View and StyleSheet from react-native and colors from colors.js.
// It is used on home and detail screens to clearly group information.

import React from 'react';
import { View, StyleSheet } from 'react-native';
import colors from '../data/colors';

export default function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 16,
  },
});
