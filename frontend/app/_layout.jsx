// This file defines the root navigation stack and wraps the app in theme, data, lock, and language providers.
// It configures the notification handler once on startup and mounts RemindersSync and LockGate.
// It uses Stack, StatusBar, ThemeProvider, LanguageProvider, RemindersProvider, LockProvider, and contexts.

import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { t } from '../data/strings';
import { ThemeProvider, useColors, useTheme } from '../utils/ThemeContext';
import { LanguageProvider } from '../utils/LanguageContext';
import { RemindersProvider } from '../utils/RemindersContext';
import { LockProvider } from '../utils/LockContext';
import { CasesProvider } from '../utils/CasesContext';
import { MedicineProvider } from '../utils/MedicineContext';
import { MoneyProvider } from '../utils/MoneyContext';
import { PeopleProvider } from '../utils/PeopleContext';
import RemindersSync from '../components/RemindersSync';
import LockGate from '../components/LockGate';
import { setupNotificationHandler } from '../utils/reminders';

setupNotificationHandler();

function RootStack() {
  const colors = useColors();
  const { isDark } = useTheme();
  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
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
    </>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <MedicineProvider>
        <MoneyProvider>
          <PeopleProvider>
            <CasesProvider>
              <RemindersProvider>
                <LockProvider>
                  <LanguageProvider>
                    <RemindersSync />
                    <LockGate>
                      <RootStack />
                    </LockGate>
                  </LanguageProvider>
                </LockProvider>
              </RemindersProvider>
            </CasesProvider>
          </PeopleProvider>
        </MoneyProvider>
      </MedicineProvider>
    </ThemeProvider>
  );
}
