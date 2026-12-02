// This file renders the Settings App lock card with On/Off chips and device check.
// Turning On checks hardware/enrollment and asks the user to authenticate once first.
// Rendered on SettingsScreen using useLock, useColors, utils/lock.js, Linking, and strings.

import React, { useMemo, useState } from 'react';
import { Linking, StyleSheet, TouchableOpacity, View } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import Button from './Button';
import { t } from '../data/strings';
import { useColors } from '../utils/ThemeContext';
import { useLock } from '../utils/LockContext';
import { canUseDeviceLock, promptDeviceUnlock } from '../utils/lock';

const CHOICES = [
  { value: true, key: 'settings.lockOn' },
  { value: false, key: 'settings.lockOff' },
];

export default function LockCard() {
  const { enabled, setEnabled } = useLock();
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [noHardware, setNoHardware] = useState(false);

  const onPick = async (val) => {
    if (!val) {
      setNoHardware(false);
      setEnabled(false);
      return;
    }
    if (enabled) return;
    const ready = await canUseDeviceLock();
    if (!ready) {
      setNoHardware(true);
      setEnabled(false);
      return;
    }
    setNoHardware(false);
    const ok = await promptDeviceUnlock(
      t('settings.lockConfirmPrompt'),
      t('settings.lockCancel')
    );
    if (ok) setEnabled(true);
  };

  return (
    <Card>
      <AppText accessibilityRole="header" bold size="subtitle">
        {t('settings.lockTitle')}
      </AppText>
      <View style={styles.row}>
        {CHOICES.map((c) => (
          <TouchableOpacity
            accessibilityRole="radio"
            accessibilityState={{ selected: enabled === c.value }}
            key={String(c.value)}
            onPress={() => onPick(c.value)}
            style={[styles.chip, enabled === c.value && styles.active]}
            testID={c.value ? 'lock-on' : 'lock-off'}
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
      {noHardware ? (
        <View>
          <AppText size="caption" style={styles.err}>
            {t('settings.lockNoHardware')}
          </AppText>
          <Button
            onPress={() => Linking.openSettings()}
            title={t('settings.lockOpenSettings')}
            variant="quiet"
          />
        </View>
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
    err: { marginTop: 10, color: colors.danger },
  });
