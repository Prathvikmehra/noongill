// This file guides users through checking unclaimed deposits, insurance, and shares.
// It uses useContent hook, Screen, Card, AppText, Field, and Button.
// It is accessed from the Find tab home screen to view verified search portals.

import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Field from '../../../components/Field';
import Button from '../../../components/Button';
import useContent from '../../../utils/useContent';
import { t } from '../../../data/strings';

export default function MoneyGuideScreen() {
  const [personName, setPersonName] = useState('');
  const { items: places, safetyTip, loading } = useContent('places');
  const list = Array.isArray(places) ? places : [];

  return (
    <Screen>
      <Card>
        <AppText bold size="title">
          {t('find.money.title')}
        </AppText>
        <AppText size="body" style={styles.subtitle}>
          {t('find.money.subtitle')}
        </AppText>
      </Card>

      {safetyTip ? (
        <Card>
          <AppText bold size="caption">
            {t('find.money.safetyTipTitle')}
          </AppText>
          <AppText size="body" style={styles.tipText}>
            {safetyTip}
          </AppText>
        </Card>
      ) : null}

      <Card>
        <AppText bold size="subtitle">
          {t('find.money.portalsTitle')}
        </AppText>
        {loading ? (
          <AppText size="body" style={styles.placeItem}>
            {t('find.money.loading')}
          </AppText>
        ) : list.length === 0 ? (
          <AppText size="body" style={styles.placeItem}>
            {t('find.money.notLoadedYet')}
          </AppText>
        ) : (
          list.map((place) => (
            <View key={place.id} style={styles.placeItem}>
              <AppText bold size="body">
                {place.name}
              </AppText>
              <AppText size="caption" style={styles.placeCovers}>
                {place.covers}
              </AppText>
            </View>
          ))
        )}
      </Card>

      <Field
        label={t('find.money.personLabel')}
        onChangeText={setPersonName}
        placeholder={t('find.money.personPlaceholder')}
        value={personName}
      />

      <Button
        onPress={() => {}}
        title={t('find.money.searchButton')}
        variant="primary"
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  subtitle: { marginTop: 8 },
  tipText: { marginTop: 4 },
  placeItem: { marginTop: 8 },
  placeCovers: { marginTop: 2 },
});
