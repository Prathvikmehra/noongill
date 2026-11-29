// This file defines the root navigation stack and wraps the app in shared data providers.
// MedicineProvider and MoneyProvider wrap PeopleProvider so removing a person deletes both.
// It uses Stack from expo-router, StatusBar, and the four context providers.

import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import colors from '../data/colors';
import { t } from '../data/strings';
import { CasesProvider } from '../utils/CasesContext';
import { MedicineProvider } from '../utils/MedicineContext';
import { MoneyProvider } from '../utils/MoneyContext';
import { PeopleProvider } from '../utils/PeopleContext';

// Providers nest so PeopleContext can clean up both money records and medicines on delete.
export default function RootLayout() {
  return (
    <MedicineProvider>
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
    </MedicineProvider>
  );
}
