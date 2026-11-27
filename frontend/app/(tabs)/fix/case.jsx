// This file displays the generated action plan, escalation ladder, and phone script.
// It uses Screen, Card, AppText, Button, and router from expo-router.
// It is accessed after submitting a new case or selecting an existing case.

import React from 'react';
import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import { t } from '../../../data/strings';

export default function CaseDetailsScreen() {
  return (
    <Screen>
      <Card>
        <AppText bold size="title">
          {t('caseDetails.title')}
        </AppText>
        <AppText size="body" style={styles.textSpacing}>
          {t('caseDetails.subtitle')}
        </AppText>
      </Card>

      <Card>
        <AppText bold size="subtitle">
          {t('caseDetails.escalationTitle')}
        </AppText>
        <AppText size="body" style={styles.textSpacing}>
          1. Company Customer Support (Days 1 - 7)
        </AppText>
        <AppText size="body">
          2. Official Regulator / Ombudsman (Day 30+)
        </AppText>
      </Card>

      <Card>
        <AppText bold size="subtitle">
          {t('caseDetails.scriptTitle')}
        </AppText>
        <AppText size="body" style={styles.textSpacing}>
          {
            'Keep calm and clearly state: "I am calling regarding an unresolved transaction."'
          }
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
  textSpacing: {
    marginTop: 8,
    marginBottom: 8,
  },
});
