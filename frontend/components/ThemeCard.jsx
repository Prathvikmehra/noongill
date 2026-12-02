// This file renders the Theme card with three large 48dp chips (Phone setting, Light, Dark).
// It uses useTheme and useColors from utils/ThemeContext.jsx and rebuilds styles with useMemo.
// Rendered on SettingsScreen so theme changes apply immediately across the whole app.

import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import { t } from '../data/strings';
import { useColors, useTheme } from '../utils/ThemeContext';

const MODES = [
  { id: 'system', key: 'settings.themeOptions.system' },
  { id: 'light', key: 'settings.themeOptions.light' },
  { id: 'dark', key: 'settings.themeOptions.dark' },
];

const makeStyles = (colors) =>
  StyleSheet.create({
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
    chip: {
      minHeight: 48,
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      justifyContent: 'center',
    },
    active: { backgroundColor: colors.primary, borderColor: colors.primary },
  });

export default function ThemeCard() {
  const { mode, setMode } = useTheme();
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <Card>
      <AppText accessibilityRole="header" bold size="subtitle">
        {t('settings.themeTitle')}
      </AppText>
      <View style={styles.row}>
        {MODES.map((item) => (
          <TouchableOpacity
            accessibilityRole="radio"
            accessibilityState={{ selected: mode === item.id }}
            key={item.id}
            onPress={() => setMode(item.id)}
            style={[styles.chip, mode === item.id && styles.active]}
          >
            <AppText
              bold={mode === item.id}
              color={mode === item.id ? colors.surface : colors.ink}
              size="caption"
            >
              {t(item.key)}
            </AppText>
          </TouchableOpacity>
        ))}
      </View>
    </Card>
  );
}
