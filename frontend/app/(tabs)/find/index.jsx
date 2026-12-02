// This file renders the Find tab home screen with Money radar summary and Medicine saver cards.
// It reads places content via useContent('places') and summarizes 'me' records using moneySummary.js.
// It links to the Money radar tracker (/find/money) and the Medicine screen (/find/medicine).

import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import { useColors } from '../../../utils/ThemeContext';
import { useLocalize } from '../../../utils/useLocalize';
import { t } from '../../../data/strings';
import useContent from '../../../utils/useContent';
import { useMoney } from '../../../utils/MoneyContext';
import { summarize } from '../../../utils/moneySummary';
import { showRupees } from '../../../utils/money';

export default function FindHomeScreen() {
  const colors = useColors();
  const localize = useLocalize();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { items: places } = useContent('places');
  const { records } = useMoney();
  const list = Array.isArray(places) ? places : [];
  const placeIds = list.map((p) => p.id);
  const summary = summarize(records, 'me', placeIds);
  const udgam = list.find((p) => p.id === 'udgam');

  return (
    <Screen>
      <Card>
        <AppText bold size="title">
          {t('find.title')}
        </AppText>
        <AppText size="body" style={styles.sub}>
          {t('find.subtitle')}
        </AppText>
      </Card>

      <Card>
        <AppText accessibilityRole="header" bold size="subtitle">
          {t('find.radarCardTitle')}
        </AppText>
        <AppText bold size="body" style={styles.line}>
          {summary.total > 0
            ? `${t('find.radarCheckedPrefix')} ${summary.checked} ${t('find.radarOfWord')} ${summary.total} ${t('find.radarPlacesWord')}`
            : t('find.radarLoading')}
        </AppText>
        {summary.located > 0 ? (
          <AppText size="body" style={styles.metric}>
            {`${t('find.radarFoundPrefix')} ${showRupees(summary.located)}`}
          </AppText>
        ) : null}
        {summary.received > 0 ? (
          <AppText size="body" style={styles.received}>
            {`${t('find.radarReceivedPrefix')} ${showRupees(summary.received)}`}
          </AppText>
        ) : null}
        {udgam && udgam.covers ? (
          <AppText size="caption" style={styles.explain}>
            {localize(udgam.covers)}
          </AppText>
        ) : null}
        <Button
          onPress={() => router.push('/find/money')}
          title={t('find.moneyButton')}
          variant="primary"
        />
      </Card>

      <Card>
        <AppText accessibilityRole="header" bold size="subtitle">
          {t('find.medicineCardTitle')}
        </AppText>
        <AppText size="caption" style={styles.sub}>
          {t('find.medicineCardSubtitle')}
        </AppText>
        <Button
          onPress={() => router.push('/find/medicine')}
          title={t('find.medicineButton')}
          variant="quiet"
        />
      </Card>
    </Screen>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    sub: { marginTop: 6 },
    line: { marginTop: 8 },
    metric: { marginTop: 4, color: colors.primary },
    received: { marginTop: 4, color: colors.success },
    explain: { marginTop: 8, color: colors.muted },
  });
