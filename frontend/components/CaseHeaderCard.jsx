// This file renders the top summary card for an active problem case.
// It uses Card, AppText, useColors, dates helpers, and rupee formatting helpers.
// Extracted from fix/case.jsx so the case details screen stays under 120 lines.

import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';
import { showRupees, parseAmount } from '../utils/money';

export default function CaseHeaderCard({ item, days }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const amt = parseAmount(item.amount);
  const amountText =
    amt !== null ? showRupees(amt) : t('fix.caseDetails.noAmount');
  const daysText =
    days !== null
      ? `${t('fix.caseDetails.dayCount')} ${days} ${t('fix.caseDetails.dayOfYourCase')}`
      : t('fix.caseDetails.dateMissing');

  return (
    <Card>
      <AppText bold size="title">
        {item.company || t('fix.caseDetails.noCompany')}
      </AppText>
      <AppText bold size="subtitle" style={styles.amount}>
        {amountText}
      </AppText>
      <AppText size="caption" style={styles.badge}>
        {daysText}
      </AppText>
    </Card>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    amount: { marginTop: 4, color: colors.primary },
    badge: { marginTop: 4, color: colors.muted },
  });
