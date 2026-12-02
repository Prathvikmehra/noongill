// This file renders an accessible date input with quick preset chips and manual date pickers.
// It uses useState from React, TouchableOpacity, View, DateInputBoxes, and date helpers.
// It is used by case forms to capture accurate incident dates without native date pickers.

import React, { useMemo, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from './AppText';
import DateInputBoxes from './DateInputBoxes';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';
import { todayText, addDays, isValidDate } from '../utils/dates';

function initialParts(val) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(val || '');
  return m ? { y: m[1], m: m[2], d: m[3] } : { d: '', m: '', y: '' };
}

export default function DateField({ value, onChangeDate, label }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const presets = [
    { label: t('fix.dateField.today'), val: todayText() },
    { label: t('fix.dateField.yesterday'), val: addDays(todayText(), -1) },
    { label: t('fix.dateField.weekAgo'), val: addDays(todayText(), -7) },
  ];
  const [isCustom, setIsCustom] = useState(
    () => Boolean(value) && !presets.some((p) => p.val === value)
  );
  const [parts, setParts] = useState(() => initialParts(value));

  const onPreset = (val) => {
    setIsCustom(false);
    onChangeDate(val);
  };

  const updatePart = (k, val) => {
    const next = { ...parts, [k]: val };
    setParts(next);
    if (next.d && next.m && next.y.length === 4) {
      onChangeDate(
        `${next.y}-${next.m.padStart(2, '0')}-${next.d.padStart(2, '0')}`
      );
    } else {
      onChangeDate('');
    }
  };

  const isInvalid =
    isCustom && (parts.d || parts.m || parts.y) && !isValidDate(value);

  return (
    <View style={styles.container}>
      <AppText bold size="caption" style={styles.label}>
        {label || t('fix.newCase.labels.date')}
      </AppText>
      <View style={styles.chipsRow}>
        {presets.map((p) => (
          <TouchableOpacity
            accessibilityRole="radio"
            accessibilityState={{ selected: !isCustom && value === p.val }}
            key={p.val}
            onPress={() => onPreset(p.val)}
            style={[
              styles.chip,
              !isCustom && value === p.val && styles.chipActive,
            ]}
          >
            <AppText bold size="caption">
              {p.label}
            </AppText>
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          accessibilityRole="radio"
          accessibilityState={{ selected: isCustom }}
          onPress={() => setIsCustom(true)}
          style={[styles.chip, isCustom && styles.chipActive]}
        >
          <AppText bold size="caption">
            {t('fix.dateField.pickDate')}
          </AppText>
        </TouchableOpacity>
      </View>

      {isCustom && (
        <DateInputBoxes
          isInvalid={isInvalid}
          onChangePart={updatePart}
          parts={parts}
        />
      )}
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    container: { marginBottom: 16 },
    label: { marginBottom: 8 },
    chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: {
      backgroundColor: colors.surface,
      paddingHorizontal: 12,
      paddingVertical: 10,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.border,
      minHeight: 48,
      justifyContent: 'center',
      alignItems: 'center',
    },
    chipActive: { backgroundColor: colors.border, borderColor: colors.primary },
  });
