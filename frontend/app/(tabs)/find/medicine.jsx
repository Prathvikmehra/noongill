// This file enables users to log and monitor household recurring medicine expenses.
// It uses useState from React, Screen, Card, AppText, Field, and Button.
// It is accessed from the Find tab home screen to manage prescription budgets.

import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Field from '../../../components/Field';
import Button from '../../../components/Button';
import { t } from '../../../data/strings';

export default function MedicineTrackerScreen() {
  const [medicineName, setMedicineName] = useState('');
  const [monthlyCost, setMonthlyCost] = useState('');

  const handleAdd = () => {
    // In future versions, this saves the medicine entry into local storage
  };

  return (
    <Screen>
      <Card>
        <AppText bold size="title">
          {t('find.medicine.title')}
        </AppText>
        <AppText size="body" style={styles.subtitle}>
          {t('find.medicine.subtitle')}
        </AppText>
      </Card>

      <Field
        label={t('find.medicine.medicineLabel')}
        onChangeText={setMedicineName}
        placeholder={t('find.medicine.medicinePlaceholder')}
        value={medicineName}
      />

      <Field
        keyboardType="numeric"
        label={t('find.medicine.costLabel')}
        onChangeText={setMonthlyCost}
        placeholder={t('find.medicine.costPlaceholder')}
        value={monthlyCost}
      />

      <Button
        onPress={handleAdd}
        title={t('find.medicine.addButton')}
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
