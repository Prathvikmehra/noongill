// This file renders the Settings Reminders card with On/Off chips and permission status.
// Turning On renders RemindersExplainBox before calling ensureReminderPermission().
// Rendered on SettingsScreen using useReminders, useColors, Linking, and strings.

import React, { useMemo, useState } from 'react';
import { Linking, StyleSheet, TouchableOpacity, View } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import Button from './Button';
import RemindersExplainBox from './RemindersExplainBox';
import { t } from '../data/strings';
import { useColors } from '../utils/ThemeContext';
import { useReminders } from '../utils/RemindersContext';
import { ensureReminderPermission } from '../utils/reminders';

const CHOICES = [
  { value: true, key: 'settings.remindersOn' },
  { value: false, key: 'settings.remindersOff' },
];

export default function RemindersCard() {
  const { enabled, setEnabled } = useReminders();
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [askExplain, setAskExplain] = useState(false);
  const [denied, setDenied] = useState(false);

  const onContinue = async () => {
    setAskExplain(false);
    const granted = await ensureReminderPermission();
    setDenied(!granted);
    setEnabled(granted);
  };
  const onPick = (val) => {
    setAskExplain(val ? !enabled : false);
    setDenied(false);
    if (!val) setEnabled(false);
  };

  return (
    <Card>
      <AppText accessibilityRole="header" bold size="subtitle">
        {t('settings.remindersTitle')}
      </AppText>
      <View style={styles.row}>
        {CHOICES.map((c) => (
          <TouchableOpacity
            accessibilityRole="radio"
            accessibilityState={{ selected: enabled === c.value }}
            key={String(c.value)}
            onPress={() => onPick(c.value)}
            style={[styles.chip, enabled === c.value && styles.active]}
            testID={c.value ? 'reminders-on' : 'reminders-off'}
          >
            <AppText
              bold={enabled === c.value}
              color={enabled === c.value ? colors.surface : colors.ink}
              size="caption"
            >
              {t(c.key)}
            </AppText>
          </TouchableOpacity>
        ))}
      </View>
      {askExplain ? (
        <RemindersExplainBox
          onCancel={() => setAskExplain(false)}
          onContinue={onContinue}
        />
      ) : null}
      {denied ? (
        <View>
          <AppText size="caption" style={styles.denied}>
            {t('settings.remindersDenied')}
          </AppText>
          <Button
            onPress={() => Linking.openSettings()}
            title={t('settings.remindersOpenSettings')}
            variant="quiet"
          />
        </View>
      ) : null}
      {enabled ? (
        <AppText size="caption" style={styles.note}>
          {t('settings.remindersExactNote')}
        </AppText>
      ) : null}
    </Card>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
    chip: {
      minHeight: 48,
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      justifyContent: 'center',
    },
    active: { backgroundColor: colors.primary, borderColor: colors.primary },
    note: { marginTop: 8, color: colors.muted },
    denied: { marginTop: 10, color: colors.danger },
  });
