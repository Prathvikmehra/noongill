// This file renders the inline plain-language explanation before asking notification permission.
// It shows the Continue and Not now buttons inside RemindersCard (never a pop-up Modal).
// Extracted from RemindersCard so both components stay concise and under 120 lines.

import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Button from './Button';
import { t } from '../data/strings';
import { useColors } from '../utils/ThemeContext';

const makeStyles = (colors) =>
  StyleSheet.create({
    box: {
      marginTop: 12,
      padding: 12,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.background,
    },
    note: { marginTop: 6, color: colors.muted },
  });

export default function RemindersExplainBox({ onContinue, onCancel }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <View style={styles.box}>
      <AppText bold size="caption">
        {t('settings.remindersExplainTitle')}
      </AppText>
      <AppText size="caption" style={styles.note}>
        {t('settings.remindersExplainBody')}
      </AppText>
      <Button
        onPress={onContinue}
        title={t('settings.remindersContinue')}
        variant="primary"
      />
      <Button
        onPress={onCancel}
        title={t('settings.remindersNotNow')}
        variant="quiet"
      />
    </View>
  );
}
