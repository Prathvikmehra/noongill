// This file renders manual numeric Day, Month, and Year input boxes for date selection.
// It uses TextInput, View, AppText from react-native, and theme styling from colors.js.
// It is used by the DateField component when manual date entry is chosen.

import React, { useMemo } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';

export default function DateInputBoxes({ parts, onChangePart, isInvalid }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const boxes = [
    {
      key: 'd',
      label: t('fix.dateField.dayLabel'),
      max: 2,
      ph: t('fix.dateField.dayPlaceholder'),
      flex: 1,
    },
    {
      key: 'm',
      label: t('fix.dateField.monthLabel'),
      max: 2,
      ph: t('fix.dateField.monthPlaceholder'),
      flex: 1,
    },
    {
      key: 'y',
      label: t('fix.dateField.yearLabel'),
      max: 4,
      ph: t('fix.dateField.yearPlaceholder'),
      flex: 1.4,
    },
  ];

  return (
    <View style={styles.customBox}>
      <View style={styles.boxesRow}>
        {boxes.map((b) => (
          <View key={b.key} style={{ flex: b.flex }}>
            <AppText size="caption">{b.label}</AppText>
            <TextInput
              keyboardType="numeric"
              maxLength={b.max}
              onChangeText={(val) => onChangePart(b.key, val)}
              placeholder={b.ph}
              placeholderTextColor={colors.muted}
              style={styles.input}
              value={parts[b.key]}
            />
          </View>
        ))}
      </View>
      {isInvalid && (
        <AppText size="caption" style={styles.error}>
          {t('fix.dateField.invalidError')}
        </AppText>
      )}
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    customBox: { marginTop: 12 },
    boxesRow: { flexDirection: 'row', gap: 10 },
    input: {
      marginTop: 4,
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 8,
      padding: 10,
      fontSize: 16,
      color: colors.ink,
      textAlign: 'center',
      minHeight: 48,
    },
    error: { color: colors.danger, marginTop: 6 },
  });
