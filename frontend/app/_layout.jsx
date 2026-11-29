// This file defines the root navigation stack and wraps the app in shared data providers.
// MoneyProvider, PeopleProvider, and CasesProvider share offline phone storage across all tabs.
// It uses Stack from expo-router, StatusBar, and the three context providers.

import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import colors from '../data/colors';
import { t } from '../data/strings';
import { CasesProvider } from '../utils/CasesContext';
import { MoneyProvider } from '../utils/MoneyContext';
import { PeopleProvider } from '../utils/PeopleContext';

// MoneyProvider wraps PeopleProvider so deleting a person also cleans up their money records.
export default function RootLayout() {
  return (
    <MoneyProvider>
      <PeopleProvider>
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
      </PeopleProvider>
    </MoneyProvider>
  );
}
