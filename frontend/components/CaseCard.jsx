// This file renders an individual problem case summary card with current step and deadline.
// It uses TouchableOpacity, View, AppText from react-native, theme colors, and money/step helpers.
// It is used by the My Cases list screen to navigate into active or resolved cases.

import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from './AppText';
import colors from '../data/colors';
import { t } from '../data/strings';
import { todayText, daysBetween } from '../utils/dates';
import { showRupees, parseAmount } from '../utils/money';
import { currentStep, daysToNext } from '../utils/steps';

export default function CaseCard({ item, ladder, onPress }) {
  const steps = ladder ? ladder.steps : [];
  const days = Math.max(
    0,
    daysBetween(item.createdOn || todayText(), todayText())
  );
  const active = currentStep(steps, days);
  const left = daysToNext(steps, days);

  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <View style={styles.header}>
        <AppText bold size="subtitle">
          {item.company || t(`fix.issues.${item.issue}`)}
        </AppText>
        {item.amount ? (
          <AppText bold size="body" style={styles.amount}>
            {showRupees(parseAmount(item.amount))}
          </AppText>
        ) : null}
      </View>
      {active ? (
        <AppText size="body" style={styles.step}>
          {t('myCases.currentStepPrefix')} {active.who}
        </AppText>
      ) : null}
      <AppText size="caption" style={styles.next}>
        {left > 0
          ? `${left} ${t('caseDetails.days')} to next step`
          : t('caseDetails.lastStep')}
      </AppText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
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
  amount: { color: colors.primary },
  step: { marginTop: 6 },
  next: { marginTop: 4, color: colors.muted },
});
