// This file manages the navigation stack and header theme for the Find tab.
// It uses Stack from expo-router, Pressable, Ionicons, and useColors.
// Rendered inside the Find bottom tab for money radar, place, person, medicine, and medicine form.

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

export default function FindStackLayout() {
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
          title: `${t('common.appName')} - ${t('common.tabs.find')}`,
          headerRight: () => <SettingsButton color={colors.primary} />,
        }}
      />
      <Stack.Screen name="money" options={{ title: t('find.money.title') }} />
      <Stack.Screen name="place" options={{ title: t('find.place.title') }} />
      <Stack.Screen name="person" options={{ title: t('find.person.title') }} />
      <Stack.Screen
        name="medicine"
        options={{ title: t('find.medicine.title') }}
      />
      <Stack.Screen
        name="medicine-form"
        options={{ title: t('find.medicineForm.addTitle') }}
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
