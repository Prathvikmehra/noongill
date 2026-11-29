// This file lets a user mark a case as resolved inline or shows the green resolved banner.
// It uses useState from React, Card, AppText, Field, Button, dates.js, and money.js.
// It is used by fix/case.jsx to record resolution date and any recovered money locally.

import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import Field from './Field';
import Button from './Button';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';
import { todayText, showDate } from '../utils/dates';
import { parseAmount, showRupees } from '../utils/money';

export default function ResolveCard({ item, onResolve }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [open, setOpen] = useState(false);
  const [amountInput, setAmountInput] = useState('');

  if (item.resolvedOn) {
    const recoveredNum = parseAmount(item.recovered);
    const recoveredText =
      recoveredNum !== null
        ? ` • ${t('fix.caseDetails.recoveredPrefix')} ${showRupees(recoveredNum)}`
        : '';
    return (
      <View style={styles.resolvedBanner}>
        <AppText bold size="body" style={styles.resolvedText}>
          {`${t('fix.caseDetails.resolvedOn')} ${showDate(item.resolvedOn)}${recoveredText}`}
        </AppText>
      </View>
    );
  }

  const handleConfirm = () => {
    const parsed = parseAmount(amountInput);
    onResolve({
      resolvedOn: todayText(),
      recovered: parsed !== null ? String(parsed) : '',
    });
    setOpen(false);
  };

  if (!open) {
    return (
      <Button
        onPress={() => setOpen(true)}
        title={t('fix.caseDetails.markResolved')}
        variant="quiet"
      />
    );
  }

  return (
    <Card>
      <Field
        keyboardType="numeric"
        label={t('fix.caseDetails.recoveredLabel')}
        onChangeText={setAmountInput}
        placeholder={t('fix.caseDetails.recoveredPlaceholder')}
        value={amountInput}
      />
      <Button
        onPress={handleConfirm}
        title={t('fix.caseDetails.confirmResolved')}
        variant="primary"
      />
      <Button
        onPress={() => setOpen(false)}
        title={t('common.back')}
        variant="quiet"
      />
    </Card>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    resolvedBanner: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.success,
      borderRadius: 14,
      padding: 16,
      marginBottom: 16,
    },
    resolvedText: { color: colors.success },
  });
