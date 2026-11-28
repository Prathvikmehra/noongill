// This file renders the active case view including progress, current actions, timeline, and checklist.
// Route parameters in Expo Router are accessed via useLocalSearchParams to look up the case ID.
// It uses Screen, Card, AppText, Button, CaseStepCard, Timeline, EvidenceList, and helpers.

import React from 'react';
import { StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import CaseStepCard from '../../../components/CaseStepCard';
import Timeline from '../../../components/Timeline';
import EvidenceList from '../../../components/EvidenceList';
import colors from '../../../data/colors';
import { t } from '../../../data/strings';
import useContent from '../../../utils/useContent';
import { useCases } from '../../../utils/CasesContext';
import { todayText, daysBetween, isValidDate } from '../../../utils/dates';
import { showRupees, parseAmount } from '../../../utils/money';
import { currentStep, nextStep, daysToNext } from '../../../utils/steps';

export default function CaseDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { cases, loaded, updateCase } = useCases();
  const { items: ladders, loading: laddersLoading } = useContent('ladders');
  const item = (cases || []).find((c) => c.id === id);

  if (!loaded || !item) {
    const msg = !loaded
      ? t('fix.caseDetails.loading')
      : t('fix.caseDetails.notFound');
    return (
      <Screen>
        <Card>
          <AppText size="body">{msg}</AppText>
        </Card>
        <Button
          onPress={() => router.back()}
          title={t('common.back')}
          variant="quiet"
        />
      </Screen>
    );
  }

  const ladder = (ladders || []).find((l) => l.issue === item.issue);
  const steps = ladder ? ladder.steps : [];
  const rawDays = isValidDate(item.createdOn)
    ? daysBetween(item.createdOn, todayText())
    : null;
  const days = rawDays !== null ? Math.max(0, rawDays) : null;
  const active = currentStep(steps, days);
  const upcoming = nextStep(steps, days);
  const daysLeft = daysToNext(steps, days);
  const parsedAmount = parseAmount(item.amount);
  const evidenceMap = item.evidence || {};
  const toggle = (label) =>
    updateCase(item.id, {
      evidence: { ...evidenceMap, [label]: !evidenceMap[label] },
    });

  return (
    <Screen>
      <Card>
        <AppText bold size="title">
          {item.company || t('fix.caseDetails.noCompany')}
        </AppText>
        <AppText bold size="subtitle" style={styles.amount}>
          {parsedAmount !== null
            ? showRupees(parsedAmount)
            : t('fix.caseDetails.noAmount')}
        </AppText>
        <AppText size="caption" style={styles.badge}>
          {days !== null
            ? `${t('fix.caseDetails.dayCount')} ${days} ${t('fix.caseDetails.dayOfYourCase')}`
            : t('fix.caseDetails.dateMissing')}
        </AppText>
      </Card>

      <CaseStepCard
        active={active}
        daysLeft={daysLeft}
        loading={laddersLoading}
        upcoming={upcoming}
      />

      <Timeline active={active} loading={laddersLoading} steps={steps} />
      <EvidenceList
        evidenceList={ladder ? ladder.evidence : []}
        evidenceMap={evidenceMap}
        loading={laddersLoading}
        onToggle={toggle}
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
});
