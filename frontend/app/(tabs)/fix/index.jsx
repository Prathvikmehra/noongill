// This file renders the Fix home screen with problem entry, issue door cards, and active case status.
// It uses Screen, Card, AppText, Button, Field, IssueDoors, Ionicons, and useCases/useContent hooks.
// It is accessed via the Fix bottom navigation tab as the main entry point for consumer disputes.

import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import Field from '../../../components/Field';
import IssueDoors from '../../../components/IssueDoors';
import colors from '../../../data/colors';
import { t } from '../../../data/strings';
import useContent from '../../../utils/useContent';
import { useCases } from '../../../utils/CasesContext';
import { parseAmount, showRupees } from '../../../utils/money';

export default function FixHomeScreen() {
  const [whatHappened, setWhatHappened] = useState('');
  const { cases } = useCases();
  const { items: ladders, loading } = useContent('ladders');

  const openCases = (cases || []).filter((c) => !c.resolvedOn);
  const totalRecovered = (cases || []).reduce((sum, c) => {
    if (!c.resolvedOn) return sum;
    const amt = parseAmount(c.recovered);
    return amt !== null ? sum + amt : sum;
  }, 0);

  const onDoor = (key) => {
    router.push({
      pathname: '/fix/new-case',
      params: { issue: key, note: whatHappened },
    });
  };

  return (
    <Screen>
      <Card>
        <AppText bold size="title">
          {t('fix.title')}
        </AppText>
        <AppText size="body" style={styles.sub}>
          {t('fix.subtitle')}
        </AppText>
      </Card>

      {totalRecovered > 0 && (
        <View style={styles.recoveredCard}>
          <AppText bold size="body" style={styles.recoveredText}>
            {`${t('fix.recoveredSoFar')} ${showRupees(totalRecovered)}`}
          </AppText>
        </View>
      )}

      {openCases.length > 0 && (
        <TouchableOpacity
          onPress={() => router.push('/fix/my-cases')}
          style={styles.openCard}
        >
          <Ionicons
            color={colors.primary}
            name="folder-open-outline"
            size={24}
          />
          <AppText bold size="body" style={styles.openText}>
            {openCases.length === 1
              ? t('fix.openCasesSingle')
              : `${t('fix.openCasesManyPrefix')} ${openCases.length} ${t('fix.openCasesPlural')}`}
          </AppText>
        </TouchableOpacity>
      )}

      <Field
        label={t('fix.whatHappenedLabel')}
        onChangeText={setWhatHappened}
        placeholder={t('fix.whatHappenedPlaceholder')}
        value={whatHappened}
      />
      <IssueDoors ladders={ladders} loading={loading} onSelect={onDoor} />
      <Button
        onPress={() => router.push('/fix/my-cases')}
        title={t('fix.myCasesButton')}
        variant="quiet"
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  sub: { marginTop: 6 },
  recoveredCard: {
    backgroundColor: colors.surface,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.success,
    marginBottom: 12,
  },
  recoveredText: { color: colors.success },
  openCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    marginBottom: 16,
    minHeight: 48,
  },
  openText: { marginLeft: 10, color: colors.primary },
});
