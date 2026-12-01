// This file renders the active case view with urgent banners, step actions, scripts, timeline, and resolve UI.
// Route parameters in Expo Router are accessed via useLocalSearchParams to look up the case ID.
// It uses Screen, Card, AppText, Button, CaseHeaderCard, UrgentBanner, DoNowCard, CallScript, Timeline, EvidenceList.

import React from 'react';
import { Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import CaseHeaderCard from '../../../components/CaseHeaderCard';
import UrgentBanner from '../../../components/UrgentBanner';
import DoNowCard from '../../../components/DoNowCard';
import CallScript from '../../../components/CallScript';
import Timeline from '../../../components/Timeline';
import EvidenceList from '../../../components/EvidenceList';
import ResolveCard from '../../../components/ResolveCard';
import { t } from '../../../data/strings';
import useContent from '../../../utils/useContent';
import { useCases } from '../../../utils/CasesContext';
import { todayText, daysBetween, isValidDate } from '../../../utils/dates';
import { currentStep, nextStep, daysToNext } from '../../../utils/steps';

export default function CaseDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { cases, loaded, updateCase, removeCase } = useCases();
  const { items: ladders, loading: laddersLoading } = useContent('ladders');
  const { items: contacts, loading: contactsLoading } = useContent('contacts');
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
  const raw = isValidDate(item.createdOn)
    ? daysBetween(item.createdOn, todayText())
    : null;
  const days = raw !== null ? Math.max(0, raw) : null;
  const active = currentStep(steps, days);
  const byId = (cid) => (contacts || []).find((c) => c.id === cid) || null;
  const evidenceMap = item.evidence || {};
  const toggle = (k) =>
    updateCase(item.id, { evidence: { ...evidenceMap, [k]: !evidenceMap[k] } });

  const onDelete = () =>
    Alert.alert('', t('fix.caseDetails.deleteConfirm'), [
      { text: t('fix.caseDetails.deleteCancel'), style: 'cancel' },
      {
        text: t('fix.caseDetails.deleteConfirmBtn'),
        style: 'destructive',
        onPress: () => {
          removeCase(item.id);
          router.replace('/fix/my-cases');
        },
      },
    ]);

  return (
    <Screen>
      <UrgentBanner
        caseItem={item}
        phone={byId('cybercrime-1930')?.phone || null}
      />
      <CaseHeaderCard days={days} item={item} />
      <DoNowCard
        active={active}
        caseItem={item}
        contact={active?.contactId ? byId(active.contactId) : null}
        daysLeft={daysToNext(steps, days)}
        loading={laddersLoading || contactsLoading}
        rbiPhone={byId('rbi-14448')?.phone || null}
        upcoming={nextStep(steps, days)}
      />
      <CallScript caseItem={item} step={active} />
      <Timeline active={active} loading={laddersLoading} steps={steps} />
      <EvidenceList
        caseId={item.id}
        evidenceList={ladder ? ladder.evidence : []}
        evidenceMap={evidenceMap}
        loading={laddersLoading}
        onToggle={toggle}
        photos={item.photos || []}
      />
      <ResolveCard item={item} onResolve={(u) => updateCase(item.id, u)} />
      <Button
        onPress={() => router.back()}
        title={t('common.back')}
        variant="quiet"
      />
      <Button
        onPress={onDelete}
        title={t('fix.caseDetails.deleteButton')}
        variant="quiet"
      />
    </Screen>
  );
}
