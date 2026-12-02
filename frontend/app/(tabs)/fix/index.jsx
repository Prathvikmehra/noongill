// This file renders the Fix home screen with fraud shortcut, problem routing, and issue doors.
// It uses useContent for ladders, keywords, and contacts, and routes via utils/router.js.
// Every action opens New Case with prefilled context rather than silently creating a case.

import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import Field from '../../../components/Field';
import FixStatusStrip from '../../../components/FixStatusStrip';
import FraudShortcutCard from '../../../components/FraudShortcutCard';
import StorageNoticeCard from '../../../components/StorageNoticeCard';
import IssueDoors from '../../../components/IssueDoors';
import { t } from '../../../data/strings';
import useContent from '../../../utils/useContent';
import { useCases } from '../../../utils/CasesContext';
import { guessIssue } from '../../../utils/router';

export default function FixHomeScreen() {
  const [whatHappened, setWhatHappened] = useState('');
  const { cases } = useCases();
  const { items: ladders, loading } = useContent('ladders');
  const { items: keywords } = useContent('keywords');
  const { items: contacts } = useContent('contacts');
  const cyberPhone = (contacts || []).find(
    (c) => c.id === 'cybercrime-1930'
  )?.phone;

  const onDoor = (key) => {
    router.push({
      pathname: '/fix/new-case',
      params: { issue: key, note: whatHappened },
    });
  };
  const onFindDoor = () => {
    const res = guessIssue(whatHappened, keywords);
    const params = { note: whatHappened };
    if (res.issue) params.issue = res.issue;
    else if (res.candidates.length === 2) {
      params.suggest = res.candidates.join(',');
    }
    router.push({ pathname: '/fix/new-case', params });
  };
  const onFraudSave = () => {
    router.push({
      pathname: '/fix/new-case',
      params: { issue: 'fraud', fraudWhen: 'hour' },
    });
  };

  return (
    <Screen>
      <StorageNoticeCard />
      <FraudShortcutCard onSaveDetails={onFraudSave} phone={cyberPhone} />
      <Card>
        <AppText bold size="title">
          {t('fix.title')}
        </AppText>
        <AppText size="body" style={styles.sub}>
          {t('fix.subtitle')}
        </AppText>
      </Card>
      <FixStatusStrip cases={cases} />
      <Field
        label={t('fix.whatHappenedLabel')}
        onChangeText={setWhatHappened}
        placeholder={t('fix.whatHappenedPlaceholder')}
        value={whatHappened}
      />
      <Button
        onPress={onFindDoor}
        title={t('fix.findRightDoor')}
        variant="primary"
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

const styles = StyleSheet.create({ sub: { marginTop: 6 } });
