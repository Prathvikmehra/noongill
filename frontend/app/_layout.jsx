// This file defines the root navigation stack and wraps the app in theme, data, lock, and language providers.
// It holds the splash screen until AppReadyGate confirms fonts and all contexts are loaded.
// It uses Stack, StatusBar, SplashScreen, AppReadyGate, LockGate, RemindersSync, and providers.

import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { t } from '../data/strings';
import { ThemeProvider, useColors, useTheme } from '../utils/ThemeContext';
import { StorageStatusProvider } from '../utils/StorageStatusContext';
import { LanguageProvider } from '../utils/LanguageContext';
import { RemindersProvider } from '../utils/RemindersContext';
import { LockProvider } from '../utils/LockContext';
import { CasesProvider } from '../utils/CasesContext';
import { MedicineProvider } from '../utils/MedicineContext';
import { MoneyProvider } from '../utils/MoneyContext';
import { PeopleProvider } from '../utils/PeopleContext';
import AppReadyGate from '../components/AppReadyGate';
import RemindersSync from '../components/RemindersSync';
import LockGate from '../components/LockGate';
import { setupNotificationHandler } from '../utils/reminders';

SplashScreen.preventAutoHideAsync().catch(() => {});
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
        <Stack.Screen
          name="sources"
          options={{ title: t('settings.sourcesTitle') }}
        />
        <Stack.Screen name="textlab" options={{ title: 'Text lab' }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <StorageStatusProvider>
      <ThemeProvider>
        <MedicineProvider>
          <MoneyProvider>
            <PeopleProvider>
              <CasesProvider>
                <RemindersProvider>
                  <LockProvider>
                    <LanguageProvider>
                      <AppReadyGate>
                        <RemindersSync />
                        <LockGate>
                          <RootStack />
                        </LockGate>
                      </AppReadyGate>
                    </LanguageProvider>
                  </LockProvider>
                </RemindersProvider>
              </CasesProvider>
            </PeopleProvider>
          </MoneyProvider>
        </MedicineProvider>
      </ThemeProvider>
    </StorageStatusProvider>
  );
}
