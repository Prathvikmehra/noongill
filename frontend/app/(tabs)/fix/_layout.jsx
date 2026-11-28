// This file manages the navigation stack for the Fix tab.
// It uses Stack from expo-router, Pressable from react-native, and Ionicons.
// It is used by Expo Router to render screens under the Fix tab section.

import React from 'react';
import { Stack, router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../../../data/colors';
import { t } from '../../../data/strings';

function SettingsButton() {
  return (
    <Pressable
      accessibilityLabel={t('common.settings')}
      accessibilityRole="button"
      hitSlop={12}
      onPress={() => router.push('/settings')}
      style={styles.settingsButton}
    >
      <Ionicons name="settings-outline" size={24} color={colors.primary} />
    </Pressable>
  );
}

export default function FixStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.primary,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: `${t('common.appName')} - ${t('common.tabs.fix')}`,
          headerRight: () => <SettingsButton />,
        }}
      />
      <Stack.Screen
        name="new-case"
        options={{ title: t('fix.newCase.title') }}
      />
      <Stack.Screen
        name="case"
        options={{ title: t('fix.caseDetails.title') }}
      />
      <Stack.Screen
        name="my-cases"
        options={{ title: t('fix.myCases.title') }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  settingsButton: {
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
