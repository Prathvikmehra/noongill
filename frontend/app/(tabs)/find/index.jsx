// This file renders the main home screen of the Find tab.
// It uses Screen, Card, AppText, Button, and router from expo-router.
// It is the gateway to unclaimed financial assets and medicine cost tracking.

import React from 'react';
import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import { t } from '../../../data/strings';

export default function FindHomeScreen() {
  return (
    <Screen>
      <Card>
        <AppText bold size="title">
          {t('find.title')}
        </AppText>
        <AppText size="body" style={styles.subtitle}>
          {t('find.subtitle')}
        </AppText>
      </Card>

      {/* Main button to launch unclaimed assets search */}
      <Button
        onPress={() => router.push('/find/money')}
        title={t('find.moneyButton')}
        variant="primary"
      />

      {/* Quiet button to access medicine cost tracker */}
      <Button
        onPress={() => router.push('/find/medicine')}
        title={t('find.medicineButton')}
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
