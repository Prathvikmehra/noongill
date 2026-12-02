// This file displays Settings: Language, Theme, Reminders, App lock, Debug info, Privacy, and Wipe.
// It uses Screen, Card, LanguageCard, ThemeCard, RemindersCard, LockCard, DebugInfoCard, DeleteDataCard.
// Accessed via the gear icon in the Fix and Find tab headers; shows offline notice via useNetwork().

import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '../components/Screen';
import Card from '../components/Card';
import AppText from '../components/AppText';
import Button from '../components/Button';
import LanguageCard from '../components/LanguageCard';
import ThemeCard from '../components/ThemeCard';
import RemindersCard from '../components/RemindersCard';
import LockCard from '../components/LockCard';
import DebugInfoCard from '../components/DebugInfoCard';
import DeleteDataCard from '../components/DeleteDataCard';
import { useColors } from '../utils/ThemeContext';
import useContent from '../utils/useContent';
import useNetwork from '../utils/useNetwork';
import { t } from '../data/strings';

export default function SettingsScreen() {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { online } = useNetwork();
  const { version, updatedOn, source, loading } = useContent('contacts');
  const sourceLabel =
    source === 'network'
      ? t('settings.sourceInternet')
      : source === 'cache'
        ? t('settings.sourceSaved')
        : source === 'bundled'
          ? t('settings.sourceBundled')
          : null;

  const statusText =
    loading || !updatedOn || !sourceLabel
      ? t('settings.notLoadedYet')
      : `${t('settings.updateInfo')} ${updatedOn} (${sourceLabel})`;

  return (
    <Screen>
      <LanguageCard />
      <ThemeCard />
      <RemindersCard />
      <LockCard />
      <Card>
        <AppText bold size="title">
          {t('settings.title')}
        </AppText>
        <AppText size="body" style={styles.subtitle}>
          {statusText}
        </AppText>
        {online === false ? (
          <AppText size="caption" style={styles.offline}>
            {t('settings.offlineNote')}
          </AppText>
        ) : null}
      </Card>
      <DebugInfoCard
        sourceLabel={sourceLabel}
        updatedOn={updatedOn}
        version={version}
      />
      <Card>
        <AppText accessibilityRole="header" bold size="subtitle">
          {t('settings.privacyTitle')}
        </AppText>
        <AppText size="body" style={styles.bodyText}>
          {t('settings.privacyBody')}
        </AppText>
      </Card>
      <Button
        onPress={() => router.push('/sources')}
        title={t('settings.sourcesButton')}
        variant="quiet"
      />
      <DeleteDataCard />
      <Button
        onPress={() => router.back()}
        title={t('common.back')}
        variant="quiet"
      />
    </Screen>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    subtitle: { marginTop: 8 },
    offline: { marginTop: 4, color: colors.muted },
    bodyText: { marginTop: 6 },
  });
