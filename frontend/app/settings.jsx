// This file displays Settings: Language and Theme pickers, content update date, privacy, and wipe.
// It uses Screen, Card, LanguageCard, ThemeCard, DeleteDataCard, Button, useContent, and strings.
// Accessed via the gear icon in the Fix and Find tab headers.

import React from 'react';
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
import DeleteDataCard from '../components/DeleteDataCard';
import useContent from '../utils/useContent';
import { t } from '../data/strings';

export default function SettingsScreen() {
  const { updatedOn, source, loading } = useContent('contacts');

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
      </Card>
      <Card>
        <AppText bold size="subtitle">
          {t('settings.aboutTitle')}
        </AppText>
        <AppText size="body" style={styles.bodyText}>
          {t('settings.aboutBody')}
        </AppText>
      </Card>
      <Card>
        <AppText bold size="subtitle">
          {t('settings.privacyTitle')}
        </AppText>
        <AppText size="body" style={styles.bodyText}>
          {t('settings.privacyBody')}
        </AppText>
      </Card>
      <DeleteDataCard />
      <Button
        onPress={() => router.back()}
        title={t('common.back')}
        variant="quiet"
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  subtitle: { marginTop: 8 },
  bodyText: { marginTop: 6 },
});
