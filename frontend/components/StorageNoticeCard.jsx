// This file shows calm storage notices on the Fix home screen when a save failed or backup exists.
// It reads lastSaveFailed and unreadableKeys from StorageStatusContext.jsx and uses theme colors.
// Kept separate from fix/index.jsx so the Fix home screen stays concise and under 120 lines.

import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import { t } from '../data/strings';
import { useColors } from '../utils/ThemeContext';
import { useStorageStatus } from '../utils/StorageStatusContext';

const makeStyles = (colors) =>
  StyleSheet.create({
    saveFail: {
      borderColor: colors.danger,
      backgroundColor: colors.dangerSurface,
    },
    unreadable: {
      borderColor: colors.border,
    },
    errText: { color: colors.danger },
  });

export default function StorageNoticeCard() {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { lastSaveFailed, unreadableKeys } = useStorageStatus();

  if (!lastSaveFailed && unreadableKeys.length === 0) return null;

  return (
    <>
      {lastSaveFailed ? (
        <Card style={styles.saveFail}>
          <AppText bold size="caption" style={styles.errText}>
            {t('fix.saveFailedNotice')}
          </AppText>
        </Card>
      ) : null}
      {unreadableKeys.length > 0 ? (
        <Card style={styles.unreadable}>
          <AppText size="caption">{t('fix.unreadableNotice')}</AppText>
        </Card>
      ) : null}
    </>
  );
}
