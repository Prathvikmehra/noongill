// This file renders manual numeric Day, Month, and Year input boxes for date selection.
// It uses TextInput, View, AppText from react-native, and theme styling from colors.js.
// It is used by the DateField component when manual date entry is chosen.

import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import AppText from './AppText';
import colors from '../data/colors';
import { t } from '../data/strings';

const BOXES = [
  { key: 'd', label: 'Day', max: 2, ph: 'DD', flex: 1 },
  { key: 'm', label: 'Month', max: 2, ph: 'MM', flex: 1 },
  { key: 'y', label: 'Year', max: 4, ph: 'YYYY', flex: 1.4 },
];

export default function DateInputBoxes({ parts, onChangePart, isInvalid }) {
  return (
    <View style={styles.customBox}>
      <View style={styles.boxesRow}>
        {BOXES.map((b) => (
          <View key={b.key} style={{ flex: b.flex }}>
            <AppText size="caption">{b.label}</AppText>
            <TextInput
              keyboardType="numeric"
              maxLength={b.max}
              onChangeText={(val) => onChangePart(b.key, val)}
              placeholder={b.ph}
              style={styles.input}
              value={parts[b.key]}
            />
          </View>
        ))}
      </View>
      {isInvalid && (
        <AppText size="caption" style={styles.error}>
          {t('dateField.invalidError')}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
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
