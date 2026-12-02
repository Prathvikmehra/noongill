// This file renders one medicine entry card with strips, monthly cost, difference, and refill status.
// It uses medicineMath.js, money.js, dates.js, colors.js, and strings from medicine.js.
// Used by MedicineScreen to display a person's saved medicines and open edit mode on tap.

import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';
import { showRupees } from '../utils/money';
import { todayText } from '../utils/dates';
import {
  monthlySaving,
  monthlySpend,
  refillDueIn,
} from '../utils/medicineMath';

function formatRefill(due) {
  if (due === null) return '';
  if (due === 0) return t('find.medicine.refillDueToday');
  if (due > 0) {
    return `${t('find.medicine.refillDueInPrefix')} ${due} ${t('find.medicine.refillDaysWord')}`;
  }
  return `${t('find.medicine.refillOverduePrefix')} ${Math.abs(due)} ${t('find.medicine.refillAgoWord')}`;
}

export default function MedicineCard({ med, onPress }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const spend = monthlySpend(med);
  const saving = monthlySaving(med);
  const dueText = formatRefill(refillDueIn(med, todayText()));
  const stripsText = `${med.strips || '1'} ${t('find.medicine.stripsPerMonth')}`;
  const costText =
    spend !== null
      ? ` · ${showRupees(spend)} ${t('find.medicine.perMonthSuffix')}`
      : '';

  return (
    <TouchableOpacity
      accessibilityRole="button"
      onPress={onPress}
      style={styles.card}
    >
      <AppText bold size="subtitle">
        {med.name}
      </AppText>
      <AppText size="caption" style={styles.meta}>
        {`${stripsText}${costText}`}
      </AppText>
      {saving !== null && saving > 0 ? (
        <AppText size="caption" style={styles.saving}>
          {`${t('find.medicine.possibleDiffPrefix')} ${showRupees(saving)} ${t('find.medicine.perMonthSuffix')}`}
        </AppText>
      ) : null}
      {dueText ? (
        <AppText size="caption" style={styles.refill}>
          {dueText}
        </AppText>
      ) : null}
    </TouchableOpacity>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 16,
      marginBottom: 12,
      minHeight: 48,
    },
    meta: { marginTop: 4, color: colors.muted },
    saving: { marginTop: 4, color: colors.success },
    refill: { marginTop: 4, color: colors.primary },
  });
