// This file renders the main home screen of the Fix tab.
// It uses Screen, Card, AppText, Button, and router from expo-router.
// It is the entry point for users seeking help with payment failures or fraud.

import React from 'react';
import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import { t } from '../../../data/strings';

export default function FixHomeScreen() {
  return (
    <Screen>
      <Card>
        <AppText bold size="title">
          {t('fix.title')}
        </AppText>
        <AppText size="body" style={styles.subtitle}>
          {t('fix.subtitle')}
        </AppText>
      </Card>

      {/* Main primary button to start a new complaint workflow */}
      <Button
        onPress={() => router.push('/fix/new-case')}
        title={t('fix.newCaseButton')}
        variant="primary"
      />

      {/* Quiet button to view locally saved cases */}
      <Button
        onPress={() => router.push('/fix/my-cases')}
        title={t('fix.myCasesButton')}
        variant="quiet"
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  subtitle: {
    marginTop: 8,
  },
});
