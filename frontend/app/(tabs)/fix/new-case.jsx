// This file renders the full-screen form for registering a new consumer problem case.
// It uses useState from React, Screen, Card, AppText, Field, and Button.
// It is accessed from the Fix tab home screen to input case facts.

import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Field from '../../../components/Field';
import Button from '../../../components/Button';
import { t } from '../../../data/strings';

export default function NewCaseScreen() {
  const [company, setCompany] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');

  const handleCreate = () => {
    // Navigate to action plan screen
    router.push('/fix/case');
  };

  return (
    <Screen>
      <Card>
        <AppText bold size="title">
          {t('newCase.title')}
        </AppText>
        <AppText size="body" style={styles.subtitle}>
          {t('newCase.subtitle')}
        </AppText>
      </Card>

      <Field
        label={t('newCase.companyLabel')}
        onChangeText={setCompany}
        placeholder={t('newCase.companyPlaceholder')}
        value={company}
      />

      <Field
        keyboardType="numeric"
        label={t('newCase.amountLabel')}
        onChangeText={setAmount}
        placeholder={t('newCase.amountPlaceholder')}
        value={amount}
      />

      {/* Dates are stored as plain YYYY-MM-DD text per project rules */}
      <Field
        label={t('newCase.dateLabel')}
        onChangeText={setDate}
        placeholder={t('newCase.datePlaceholder')}
        value={date}
      />

      <Button
        onPress={handleCreate}
        title={t('newCase.createButton')}
        variant="primary"
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  subtitle: {
    marginTop: 8,
  },
});
