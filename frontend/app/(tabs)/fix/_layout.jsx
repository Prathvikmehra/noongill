// This file manages the navigation stack and header theme for the Fix tab.
// It uses Stack from expo-router, Pressable, Ionicons, and useColors.
// Rendered inside the Fix bottom tab for dispute home, creation, active case, and case list.

import React from 'react';
import { Stack, router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColors } from '../../../utils/ThemeContext';
import { t } from '../../../data/strings';

function SettingsButton({ color }) {
  return (
    <Pressable
      accessibilityLabel={t('common.settings')}
      accessibilityRole="button"
      hitSlop={12}
      onPress={() => router.push('/settings')}
      style={styles.settingsButton}
    >
      <Ionicons name="settings-outline" size={24} color={color} />
    </Pressable>
  );
}

export default function FixStackLayout() {
  const colors = useColors();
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
          headerRight: () => <SettingsButton color={colors.primary} />,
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
      <Stack.Screen
        name="photo"
        options={{ title: t('fix.caseDetails.photo.title') }}
      />
      <Stack.Screen
        name="photo-view"
        options={{ title: t('fix.caseDetails.photo.viewTitle') }}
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
