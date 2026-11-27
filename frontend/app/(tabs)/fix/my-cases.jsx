// This file lists all problem cases previously saved by the user on the device.
// It uses Screen, Card, AppText, Button, and router from expo-router.
// It is opened from the Fix tab home screen to review past progress.

import React from 'react';
import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import { t } from '../../../data/strings';

export default function MyCasesScreen() {
  return (
    <Screen>
      <Card>
        <AppText bold size="title">
          {t('myCases.title')}
        </AppText>
        <AppText size="body" style={styles.subtitle}>
          {t('myCases.subtitle')}
        </AppText>
      </Card>

      <Card>
        <AppText size="body" style={styles.emptyText}>
          {t('myCases.empty')}
        </AppText>
      </Card>

      <Button
        onPress={() => router.push('/fix/new-case')}
        title={t('fix.newCaseButton')}
        variant="primary"
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  subtitle: {
    marginTop: 8,
  },
  emptyText: {
    textAlign: 'center',
    paddingVertical: 12,
  },
});
