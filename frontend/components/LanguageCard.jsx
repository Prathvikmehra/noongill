// This file renders the Language card with three large 48dp chips (English, Hindi, Gujarati).
// It uses useLanguage and useColors plus a note that some backend guides remain English-only.
// Rendered on SettingsScreen so switching language immediately remounts screens cleanly.

import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import { t } from '../data/strings';
import { useColors } from '../utils/ThemeContext';
import { useLanguage } from '../utils/LanguageContext';

const OPTIONS = [
  { id: 'en', key: 'settings.languageOptions.en' },
  { id: 'hi', key: 'settings.languageOptions.hi' },
  { id: 'gu', key: 'settings.languageOptions.gu' },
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
    note: { marginTop: 10, color: colors.muted },
  });

export default function LanguageCard() {
  const { language, setLanguage } = useLanguage();
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <Card>
      <AppText accessibilityRole="header" bold size="subtitle">
        {t('settings.languageTitle')}
      </AppText>
      <View style={styles.row}>
        {OPTIONS.map((item) => (
          <TouchableOpacity
            accessibilityRole="radio"
            accessibilityState={{ selected: language === item.id }}
            key={item.id}
            onPress={() => setLanguage(item.id)}
            style={[styles.chip, language === item.id && styles.active]}
          >
            <AppText
              bold={language === item.id}
              color={language === item.id ? colors.surface : colors.ink}
              size="caption"
            >
              {t(item.key)}
            </AppText>
          </TouchableOpacity>
        ))}
      </View>
      <AppText size="caption" style={styles.note}>
        {t('settings.languageBackendNote')}
      </AppText>
    </Card>
  );
}
