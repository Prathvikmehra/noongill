// This file renders the calm full-screen lock prompt shown when Dastak is locked.
// It checks device lock support, allows PIN/pattern fallback, and offers recovery if lock is off.
// Used only by LockGate.jsx so private cases and household records stay hidden until unlocked.

import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from './AppText';
import Button from './Button';
import { t } from '../data/strings';
import { useColors } from '../utils/ThemeContext';
import { canUseDeviceLock, promptDeviceUnlock } from '../utils/lock';

const makeStyles = (colors) =>
  StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: colors.background,
      justifyContent: 'center',
      padding: 24,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 24,
    },
    title: { textAlign: 'center', marginBottom: 8 },
    body: { textAlign: 'center', color: colors.muted, marginBottom: 16 },
    err: { marginTop: 12, textAlign: 'center', color: colors.danger },
  });

export default function LockScreen({
  onUnlock,
  onDisableLock,
  onAuthStart,
  onAuthEnd,
}) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [failed, setFailed] = useState(false);
  const [noPhoneLock, setNoPhoneLock] = useState(false);

  const onPressUnlock = async () => {
    onAuthStart();
    try {
      const ready = await canUseDeviceLock();
      if (!ready) {
        setNoPhoneLock(true);
        setFailed(false);
        return;
      }
      setNoPhoneLock(false);
      const ok = await promptDeviceUnlock(
        t('settings.lockPrompt'),
        t('settings.lockCancel')
      );
      if (ok) {
        setFailed(false);
        onUnlock();
      } else {
        setFailed(true);
      }
    } finally {
      onAuthEnd();
    }
  };

  return (
    <SafeAreaView style={styles.root} testID="lock-screen">
      <View style={styles.card}>
        <AppText bold size="hero" style={styles.title}>
          {t('common.appName')}
        </AppText>
        <AppText size="body" style={styles.body}>
          {t('settings.lockScreenBody')}
        </AppText>
        {noPhoneLock ? (
          <>
            <AppText size="caption" style={styles.err}>
              {t('settings.lockDisabledPhone')}
            </AppText>
            <Button
              onPress={onDisableLock}
              title={t('settings.lockContinueWithout')}
              variant="primary"
            />
          </>
        ) : (
          <Button
            onPress={onPressUnlock}
            title={t('settings.lockUnlockButton')}
            variant="primary"
          />
        )}
        {failed ? (
          <AppText size="caption" style={styles.err}>
            {t('settings.lockFailed')}
          </AppText>
        ) : null}
      </View>
    </SafeAreaView>
  );
}
