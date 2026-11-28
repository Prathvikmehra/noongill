// This file displays the full-screen new problem case form with adaptive issue labels.
// KeyboardAvoidingView with behavior undefined on Android allows the system window resize to work cleanly.
// It uses Screen, Card, AppText, Field, Button, DateField, IssueSelector, and useCases.

import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Field from '../../../components/Field';
import Button from '../../../components/Button';
import DateField from '../../../components/DateField';
import IssueSelector from '../../../components/IssueSelector';
import colors from '../../../data/colors';
import { t } from '../../../data/strings';
import { useCases } from '../../../utils/CasesContext';

const SUFFIX = {
  refund: 'Refund',
  fraud: 'Fraud',
  bank: 'Bank',
  insurance: 'Insurance',
};

export default function NewCaseScreen() {
  const params = useLocalSearchParams();
  const { addCase } = useCases();
  const [form, setForm] = useState({
    issue: SUFFIX[params.issue] ? params.issue : '',
    company: '',
    amount: '',
    reference: '',
    incidentDate: '',
    fraudWhen: '',
    note: params.note || '',
  });
  const set = (key) => (val) => setForm((prev) => ({ ...prev, [key]: val }));
  const suffix = SUFFIX[form.issue] || 'Default';
  const handleSave = () => {
    const id = addCase(form);
    if (id) router.replace({ pathname: '/fix/case', params: { id } });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <Screen>
        <Card>
          <AppText bold size="title">
            {t('fix.newCase.title')}
          </AppText>
          <AppText size="body" style={styles.subtitle}>
            {t('fix.newCase.subtitle')}
          </AppText>
        </Card>

        <IssueSelector
          fraudWhen={form.fraudWhen}
          issue={form.issue}
          onSelectFraudWhen={set('fraudWhen')}
          onSelectIssue={set('issue')}
        />

        <Field
          label={t(`fix.newCase.labels.company${suffix}`)}
          onChangeText={set('company')}
          value={form.company}
        />
        <Field
          keyboardType="numeric"
          label={t('fix.newCase.labels.amount')}
          onChangeText={set('amount')}
          value={form.amount}
        />
        <Field
          label={t(`fix.newCase.labels.ref${suffix}`)}
          onChangeText={set('reference')}
          value={form.reference}
        />
        <DateField
          onChangeDate={set('incidentDate')}
          value={form.incidentDate}
        />
        <Field
          label={t('fix.newCase.labels.note')}
          onChangeText={set('note')}
          value={form.note}
        />

        {!form.issue ? (
          <AppText size="caption" style={styles.hint}>
            {t('fix.newCase.pickIssueHint')}
          </AppText>
        ) : null}
        <Button
          disabled={!form.issue}
          onPress={handleSave}
          title={t('fix.newCase.saveButton')}
          variant="primary"
        />
        <Button
          onPress={() => router.back()}
          title={t('common.back')}
          variant="quiet"
        />
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  subtitle: { marginTop: 4 },
  hint: { color: colors.muted, textAlign: 'center', marginBottom: 4 },
});
