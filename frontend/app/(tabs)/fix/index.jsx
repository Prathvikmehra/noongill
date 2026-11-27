// This file renders the Fix home screen with problem entry, issue door cards, and active case status.
// It uses Screen, Card, AppText, Button, Field, Ionicons, and useCases/useContent hooks.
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
import colors from '../../../data/colors';
import { t } from '../../../data/strings';
import useContent from '../../../utils/useContent';
import { useCases } from '../../../utils/CasesContext';

const ISSUES = [
  { issue: 'refund', icon: 'return-up-back-outline' },
  { issue: 'fraud', icon: 'shield-outline' },
  { issue: 'bank', icon: 'business-outline' },
  { issue: 'insurance', icon: 'document-text-outline' },
];

export default function FixHomeScreen() {
  const [whatHappened, setWhatHappened] = useState('');
  const { cases } = useCases();
  const { items: ladders } = useContent('ladders');

  const openCases = (cases || []).filter((c) => !c.resolvedOn);
  const ladderMap = Object.fromEntries(
    (ladders || []).map((l) => [l.issue, l.title])
  );

  const handleSelect = (key) => {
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
              : `You have ${openCases.length} ${t('fix.openCasesPlural')}`}
          </AppText>
        </TouchableOpacity>
      )}

      <Field
        label={t('fix.whatHappenedLabel')}
        onChangeText={setWhatHappened}
        placeholder={t('fix.whatHappenedPlaceholder')}
        value={whatHappened}
      />

      <View style={styles.doors}>
        {ISSUES.map((item) => (
          <TouchableOpacity
            key={item.issue}
            onPress={() => handleSelect(item.issue)}
            style={styles.door}
          >
            <Ionicons color={colors.primary} name={item.icon} size={32} />
            <AppText bold size="subtitle" style={styles.doorTitle}>
              {ladderMap[item.issue] || t(`fix.issues.${item.issue}`)}
            </AppText>
          </TouchableOpacity>
        ))}
      </View>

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
  doors: { gap: 12, marginBottom: 16 },
  door: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
  },
  doorTitle: { marginLeft: 14, flex: 1 },
});
