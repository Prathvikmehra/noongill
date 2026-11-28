// This file configures the bottom tab bar containing the Fix and Find tabs.
// It uses Tabs from expo-router, Ionicons from @expo/vector-icons, and colors from colors.js.
// It is rendered inside the root Stack layout to provide primary app navigation.

import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import colors from '../../data/colors';
import { t } from '../../data/strings';

// Rule 9: We do not override tab bar height or padding to prevent clipping on Android 3-button bars.
// We configure only colors and icons using React Navigation's default dimensions.
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
      }}
    >
      <Tabs.Screen
        name="fix"
        options={{
          title: t('common.tabs.fix'),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="build-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="find"
        options={{
          title: t('common.tabs.find'),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
