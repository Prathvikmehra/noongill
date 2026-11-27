// This file displays the generated action plan, escalation ladder, and steps from loaded content.
// It uses Screen, Card, AppText, Button, router from expo-router, and useContent hook.
// It is accessed after submitting a new case or selecting an existing case.

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import useContent from '../../../utils/useContent';
import { t } from '../../../data/strings';

export default function CaseDetailsScreen() {
  const { items: ladders } = useContent('ladders');
  const activeLadder = (ladders && ladders[0]) || null;
  const steps = activeLadder ? activeLadder.steps : [];

  return (
    <Screen>
      <Card>
        <AppText bold size="title">
          {activeLadder ? activeLadder.title : t('caseDetails.title')}
        </AppText>
        <AppText size="body" style={styles.textSpacing}>
          {t('caseDetails.subtitle')}
        </AppText>
      </Card>

      <Card>
        <AppText bold size="subtitle">
          {t('caseDetails.escalationTitle')}
        </AppText>
        {steps.map((step, index) => (
          <View key={step.id || index} style={styles.stepItem}>
            <AppText bold size="body">
              {index + 1}. {step.who} (Day {step.dayOffset}+)
            </AppText>
            <AppText size="caption" style={styles.stepHow}>
              {step.how}
            </AppText>
          </View>
        ))}
      </Card>

      {steps.length > 0 && steps[0].request ? (
        <Card>
          <AppText bold size="subtitle">
            {t('caseDetails.scriptTitle')}
          </AppText>
          <AppText size="body" style={styles.textSpacing}>
            {steps[0].request}
          </AppText>
        </Card>
      ) : null}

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
  stepItem: {
    marginTop: 8,
  },
  stepHow: {
    marginTop: 2,
  },
});
