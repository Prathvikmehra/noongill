// This file provides a themed scrollable container that respects safe screen edges.
// It rebuilds StyleSheet via useMemo whenever active theme colours change.
// It wraps all top-level screen views across Fix, Find, and Settings.

import React, { useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColors } from '../utils/ThemeContext';

// Rebuild styles when colors change so switching light/dark theme updates backgrounds cleanly.
const makeStyles = (colors) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: 16,
      paddingBottom: 32,
    },
  });

export default function Screen({ children, style, contentContainerStyle }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <SafeAreaView
      edges={['left', 'right', 'bottom']}
      style={[styles.safeArea, style]}
      testID="screen-root"
    >
      <ScrollView
        contentContainerStyle={[styles.content, contentContainerStyle]}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
