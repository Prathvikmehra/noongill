// This file guides users through checking unclaimed deposits, insurance, and shares.
// It uses useState from React, Screen, Card, AppText, Field, and Button.
// It is accessed from the Find tab home screen to organize asset searches.

import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Field from '../../../components/Field';
import Button from '../../../components/Button';
import { t } from '../../../data/strings';

export default function MoneyGuideScreen() {
  const [personName, setPersonName] = useState('');

  const handleTrack = () => {
    // In future versions, this adds a new search target person
  };

  return (
    <Screen>
      <Card>
        <AppText bold size="title">
          {t('money.title')}
        </AppText>
        <AppText size="body" style={styles.subtitle}>
          {t('money.subtitle')}
        </AppText>
      </Card>

      <Field
        label={t('money.personLabel')}
        onChangeText={setPersonName}
        placeholder={t('money.personPlaceholder')}
        value={personName}
      />

      <Button
        onPress={handleTrack}
        title={t('money.searchButton')}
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
