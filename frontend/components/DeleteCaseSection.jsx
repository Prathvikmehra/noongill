// This file renders the quiet Delete this case button and calm error message on fail.
// It uses Alert, Button, AppText, useColors, and expo-router to confirm before removing.
// Used at the bottom of app/(tabs)/fix/case.jsx; only leaves when removeCase returns ok.

import React, { useMemo, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import AppText from './AppText';
import Button from './Button';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';

export default function DeleteCaseSection({ caseId, onRemove }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [error, setError] = useState('');

  const onDelete = () =>
    Alert.alert('', t('fix.caseDetails.deleteConfirm'), [
      { text: t('fix.caseDetails.deleteCancel'), style: 'cancel' },
      {
        text: t('fix.caseDetails.deleteConfirmBtn'),
        style: 'destructive',
        onPress: async () => {
          setError('');
          const res = await onRemove(caseId);
          if (!res || !res.ok) {
            setError(t('fix.caseDetails.deleteFailed'));
            return;
          }
          router.replace('/fix/my-cases');
        },
      },
    ]);

  return (
    <View>
      <Button
        onPress={onDelete}
        title={t('fix.caseDetails.deleteButton')}
        variant="quiet"
      />
      {error ? (
        <AppText size="caption" style={styles.err}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    err: { color: colors.danger, textAlign: 'center', marginTop: 4 },
  });
