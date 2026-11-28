// This file defines the root navigation stack and wraps the app in CasesProvider.
// Context makes problem cases available everywhere in the app without passing props manually.
// It uses Stack from expo-router, StatusBar from expo-status-bar, and CasesProvider.

import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import colors from '../data/colors';
import { t } from '../data/strings';
import { CasesProvider } from '../utils/CasesContext';

// In Expo Router, a Stack navigator manages screen transitions and headers.
// CasesProvider wraps the stack so all nested screens share one offline case list.
export default function RootLayout() {
  return (
    <CasesProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.primary,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="settings"
          options={{ title: t('common.settings') }}
        />
      </Stack>
    </CasesProvider>
  );
}
