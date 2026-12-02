// This file renders the Delete all my data card with confirmation Alert and outcome feedback.
// It uses deleteAllData from utils/deleteAll.js plus resetAll from all four data contexts.
// Rendered on SettingsScreen; keeps the user's theme and language choices while erasing data.

import React, { useMemo, useState } from 'react';
import { Alert, StyleSheet } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import Button from './Button';
import { t } from '../data/strings';
import { useColors } from '../utils/ThemeContext';
import { deleteAllData } from '../utils/deleteAll';
import { useCases } from '../utils/CasesContext';
import { usePeople } from '../utils/PeopleContext';
import { useMoney } from '../utils/MoneyContext';
import { useMedicines } from '../utils/MedicineContext';
import { useReminders } from '../utils/RemindersContext';
import { useLock } from '../utils/LockContext';

const makeStyles = (colors) =>
  StyleSheet.create({
    body: { marginTop: 6 },
    ok: { marginTop: 10, color: colors.success },
    err: { marginTop: 10, color: colors.danger },
  });

export default function DeleteDataCard() {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { resetAll: resetCases } = useCases();
  const { resetAll: resetPeople } = usePeople();
  const { resetAll: resetMoney } = useMoney();
  const { resetAll: resetMedicines } = useMedicines();
  const { resetAll: resetReminders } = useReminders();
  const { resetAll: resetLock } = useLock();
  const [result, setResult] = useState('');

  const confirmDelete = () => {
    Alert.alert('', t('settings.deleteConfirmText'), [
      { text: t('settings.deleteCancel'), style: 'cancel' },
      {
        text: t('settings.deleteConfirm'),
        style: 'destructive',
        onPress: async () => {
          const res = await deleteAllData([
            resetCases,
            resetPeople,
            resetMoney,
            resetMedicines,
            resetReminders,
            resetLock,
          ]);
          setResult(res.ok ? 'ok' : 'err');
        },
      },
    ]);
  };

  return (
    <Card>
      <AppText accessibilityRole="header" bold size="subtitle">
        {t('settings.deleteTitle')}
      </AppText>
      <AppText size="caption" style={styles.body}>
        {t('settings.deleteBody')}
      </AppText>
      <Button
        onPress={confirmDelete}
        title={t('settings.deleteButton')}
        variant="quiet"
      />
      {result === 'ok' ? (
        <AppText bold size="caption" style={styles.ok}>
          {t('settings.deleteSuccess')}
        </AppText>
      ) : null}
      {result === 'err' ? (
        <AppText bold size="caption" style={styles.err}>
          {t('settings.deleteError')}
        </AppText>
      ) : null}
    </Card>
  );
}
