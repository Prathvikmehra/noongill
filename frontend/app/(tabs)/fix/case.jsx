// This file renders the active case view including progress, current actions, timeline, and evidence checklist.
// Route parameters in Expo Router are accessed via useLocalSearchParams to look up the case ID.
// It uses Screen, Card, AppText, Button, Timeline, EvidenceList, useCases, and date/money/step helpers.

import React from 'react';
import { StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import Timeline from '../../../components/Timeline';
import EvidenceList from '../../../components/EvidenceList';
import colors from '../../../data/colors';
import { t } from '../../../data/strings';
import useContent from '../../../utils/useContent';
import { useCases } from '../../../utils/CasesContext';
import { todayText, daysBetween } from '../../../utils/dates';
import { showRupees, parseAmount } from '../../../utils/money';
import { currentStep, nextStep, daysToNext } from '../../../utils/steps';

export default function CaseDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { cases, updateCase } = useCases();
  const { items: ladders } = useContent('ladders');

  const item = (cases || []).find((c) => c.id === id) || (cases && cases[0]);
  if (!item) {
    return (
      <Screen>
        <Card>
          <AppText size="body">{t('myCases.emptyTitle')}</AppText>
        </Card>
        <Button
          onPress={() => router.back()}
          title={t('common.back')}
          variant="quiet"
        />
      </Screen>
    );
  }

  const ladder =
    (ladders || []).find((l) => l.issue === item.issue) ||
    (ladders && ladders[0]);
  const steps = ladder ? ladder.steps : [];
  const days = Math.max(
    0,
    daysBetween(item.createdOn || todayText(), todayText())
  );
  const active = currentStep(steps, days);
  const upcoming = nextStep(steps, days);
  const daysLeft = daysToNext(steps, days);
  const evidenceMap = item.evidence || {};

  const toggleEvidence = (label) => {
    updateCase(item.id, {
      evidence: { ...evidenceMap, [label]: !evidenceMap[label] },
    });
  };

  return (
    <Screen>
      <Card>
        <AppText bold size="title">
          {item.company || t(`fix.issues.${item.issue}`)}
        </AppText>
        {item.amount ? (
          <AppText bold size="subtitle" style={styles.amount}>
            {showRupees(parseAmount(item.amount))}
          </AppText>
        ) : null}
        <AppText size="caption" style={styles.badge}>
          Day {days} {t('caseDetails.dayOfYourCase')}
        </AppText>
      </Card>

      {active ? (
        <Card>
          <AppText bold size="caption" style={styles.doNow}>
            {t('caseDetails.doThisNow')}
          </AppText>
          <AppText bold size="subtitle" style={styles.activeWho}>
            {active.who}
          </AppText>
          <AppText size="body" style={styles.activeHow}>
            {active.how}
          </AppText>
          <AppText size="caption" style={styles.hint}>
            {upcoming
              ? `${t('caseDetails.nextStepIn')} ${daysLeft} ${t('caseDetails.days')}: ${upcoming.who}`
              : t('caseDetails.lastStep')}
          </AppText>
        </Card>
      ) : null}

      <Timeline active={active} steps={steps} />

      <EvidenceList
        evidenceList={ladder?.evidence || []}
        evidenceMap={evidenceMap}
        onToggle={toggleEvidence}
      />

      <Button
        onPress={() => router.back()}
        title={t('common.back')}
        variant="quiet"
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  amount: { marginTop: 4, color: colors.primary },
  badge: { marginTop: 4, color: colors.muted },
  doNow: { color: colors.action, textTransform: 'uppercase' },
  activeWho: { marginTop: 4 },
  activeHow: { marginTop: 6 },
  hint: { marginTop: 8, color: colors.muted, fontStyle: 'italic' },
});
