// This file defines the root navigation stack for the entire application.
// It uses Stack from expo-router to coordinate between the main tab bar and modal screens.
// It is the top-level layout component loaded automatically by Expo Router.

import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import colors from '../data/colors';

// In Expo Router, a Stack navigator manages a stack of screens where new screens
// are pushed on top and popped off when navigating back.
export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.primary,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        {/* The tabs group holds our two primary bottom tabs: Fix and Find */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* Settings is presented as a card stack screen */}
        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
      </Stack>
    </>
  );
}
