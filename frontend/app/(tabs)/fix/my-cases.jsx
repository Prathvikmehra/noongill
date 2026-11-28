// This file displays the list of in-progress and resolved consumer dispute cases saved on this phone.
// It uses Screen, Card, AppText, Button, CaseCard, useCases, and useContent.
// It is accessed from the Fix home screen to view or resume open problem resolution plans.

import React from 'react';
import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import CaseCard from '../../../components/CaseCard';
import { t } from '../../../data/strings';
import { useCases } from '../../../utils/CasesContext';
import useContent from '../../../utils/useContent';

export default function MyCasesScreen() {
  const { cases, loaded } = useCases();
  const { items: ladders, loading: laddersLoading } = useContent('ladders');

  const inProgress = (cases || []).filter((c) => !c.resolvedOn);
  const resolved = (cases || []).filter((c) => Boolean(c.resolvedOn));

  const renderCard = (item) => {
    const ladder = (ladders || []).find((l) => l.issue === item.issue);
    return (
      <CaseCard
        key={item.id}
        item={item}
        ladder={ladder}
        laddersLoading={laddersLoading}
        onPress={() =>
          router.push({ pathname: '/fix/case', params: { id: item.id } })
        }
      />
    );
  };

  return (
    <Screen>
      <Card>
        <AppText bold size="title">
          {t('fix.myCases.title')}
        </AppText>
        <AppText size="body" style={styles.subtitle}>
          {t('fix.myCases.subtitle')}
        </AppText>
      </Card>

      {!loaded ? (
        <Card>
          <AppText size="body">{t('fix.myCases.loading')}</AppText>
        </Card>
      ) : cases.length === 0 ? (
        <Card>
          <AppText bold size="subtitle">
            {t('fix.myCases.emptyTitle')}
          </AppText>
          <AppText size="body" style={styles.emptyDesc}>
            {t('fix.myCases.emptySubtitle')}
          </AppText>
          <Button
            onPress={() => router.push('/fix/new-case')}
            title={t('fix.myCases.startCase')}
            variant="primary"
          />
        </Card>
      ) : (
        <>
          <AppText bold size="subtitle" style={styles.sectionTitle}>
            {t('fix.myCases.inProgress')} ({inProgress.length})
          </AppText>
          {inProgress.map(renderCard)}

          {resolved.length > 0 && (
            <>
              <AppText bold size="subtitle" style={styles.sectionTitle}>
                {t('fix.myCases.resolved')} ({resolved.length})
              </AppText>
              {resolved.map(renderCard)}
            </>
          )}
        </>
      )}

      <Button
        onPress={() => router.back()}
        title={t('common.back')}
        variant="quiet"
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  subtitle: { marginTop: 4 },
  sectionTitle: { marginTop: 12, marginBottom: 8 },
  emptyDesc: { marginTop: 6, marginBottom: 16 },
});
