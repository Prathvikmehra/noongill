// This file displays app settings and clear privacy information to reassure users.
// It uses Screen, Card, AppText, Button, router from expo-router, and useContent hook.
// It is accessed via the gear icon in the header of Fix and Find home screens.

import React from 'react';
import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '../components/Screen';
import Card from '../components/Card';
import AppText from '../components/AppText';
import Button from '../components/Button';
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

  // Show the update line only once content finishes loading and has a real date
  const statusText =
    loading || !updatedOn || !sourceLabel
      ? t('settings.notLoadedYet')
      : `${t('settings.updateInfo')} ${updatedOn} (${sourceLabel})`;

  return (
    <Screen>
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
