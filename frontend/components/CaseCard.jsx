// This file renders an individual problem case summary card with current step and deadline.
// It uses TouchableOpacity, View, AppText from react-native, theme colors, and date/money/step helpers.
// It is used by the My Cases list screen to navigate into active or resolved cases.

import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { useLocalize } from '../utils/useLocalize';
import { t } from '../data/strings';
import { todayText, daysBetween, isValidDate, showDate } from '../utils/dates';
import { showRupees, parseAmount } from '../utils/money';
import { currentStep, daysToNext } from '../utils/steps';

export default function CaseCard({ item, ladder, laddersLoading, onPress }) {
  const colors = useColors();
  const localize = useLocalize();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const steps = ladder ? ladder.steps : [];
  const rawDays = isValidDate(item.createdOn)
    ? daysBetween(item.createdOn, todayText())
    : null;
  const days = rawDays !== null ? Math.max(0, rawDays) : null;
  const active = currentStep(steps, days);
  const left = daysToNext(steps, days);
  const parsedAmount = parseAmount(item.amount);
  const recoveredNum = parseAmount(item.recovered);

  const statusLine = item.resolvedOn
    ? `${t('fix.caseDetails.resolvedOn')} ${showDate(item.resolvedOn)}${recoveredNum !== null ? ` • ${t('fix.caseDetails.recoveredPrefix')} ${showRupees(recoveredNum)}` : ''}`
    : laddersLoading
      ? t('common.loading')
      : days === null
        ? t('fix.myCases.dateMissing')
        : !active
          ? t('fix.caseDetails.stepsNotLoaded')
          : left !== null
            ? `${left} ${t('fix.caseDetails.days')} ${t('fix.caseDetails.toNextStep')}`
            : t('fix.caseDetails.lastStep');

  return (
    <TouchableOpacity
      accessibilityRole="button"
      onPress={onPress}
      style={styles.card}
    >
      <View style={styles.header}>
        <AppText bold size="subtitle" style={styles.company}>
          {item.company || t('fix.caseDetails.noCompany')}
        </AppText>
        <AppText bold size="body" style={styles.amount}>
          {parsedAmount !== null
            ? showRupees(parsedAmount)
            : t('fix.caseDetails.noAmount')}
        </AppText>
      </View>
      {!item.resolvedOn && active ? (
        <AppText size="body" style={styles.step}>
          {t('fix.myCases.currentStepPrefix')} {localize(active.who)}
        </AppText>
      ) : null}
      <AppText
        size="caption"
        style={item.resolvedOn ? styles.resolved : styles.next}
      >
        {statusLine}
      </AppText>
    </TouchableOpacity>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      padding: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 12,
      minHeight: 64,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    company: { flexShrink: 1, marginRight: 8 },
    amount: { color: colors.primary },
    step: { marginTop: 6 },
    next: { marginTop: 4, color: colors.muted },
    resolved: { marginTop: 6, color: colors.success },
  });
