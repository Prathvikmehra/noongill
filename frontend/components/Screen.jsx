// This file provides a consistent scrollable container that respects safe screen edges.
// It uses SafeAreaView from react-native-safe-area-context and ScrollView from react-native.
// It wraps all top-level screen views to prevent content from hitting device status bars.

import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../data/colors';

export default function Screen({ children, style, contentContainerStyle }) {
  return (
    <SafeAreaView
      edges={['left', 'right', 'bottom']}
      style={[styles.safeArea, style]}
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

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
});
