// This file manages the navigation stack for the Find tab.
// It uses Stack from expo-router, Pressable from react-native, and Ionicons.
// It is used by Expo Router to render screens under the Find tab section.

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

export default function FindStackLayout() {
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
          title: `${t('common.appName')} - ${t('common.tabs.find')}`,
          headerRight: () => <SettingsButton />,
        }}
      />
      <Stack.Screen name="money" options={{ title: t('find.money.title') }} />
      <Stack.Screen
        name="medicine"
        options={{ title: t('find.medicine.title') }}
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
