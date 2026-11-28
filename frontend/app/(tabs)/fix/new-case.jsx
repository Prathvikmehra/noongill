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
import { t } from '../../../data/strings';
import { useCases } from '../../../utils/CasesContext';

const ISSUE_LABELS = {
  refund: ['companyRefund', 'refRefund'],
  fraud: ['companyFraud', 'refFraud'],
  bank: ['companyBank', 'refBank'],
  insurance: ['companyInsurance', 'refInsurance'],
};

export default function NewCaseScreen() {
  const params = useLocalSearchParams();
  const { addCase } = useCases();

  const [issue, setIssue] = useState(params.issue || 'refund');
  const [company, setCompany] = useState('');
  const [amount, setAmount] = useState('');
  const [reference, setReference] = useState('');
  const [incidentDate, setIncidentDate] = useState('');
  const [fraudWhen, setFraudWhen] = useState('');
  const [note, setNote] = useState(params.note || '');

  const [companyKey, refKey] = ISSUE_LABELS[issue] || [
    'companyDefault',
    'refDefault',
  ];

  const handleSave = () => {
    const id = addCase({
      issue,
      company,
      amount,
      reference,
      incidentDate,
      fraudWhen,
      note,
    });
    router.replace({ pathname: '/fix/case', params: { id } });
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
          fraudWhen={fraudWhen}
          issue={issue}
          onSelectFraudWhen={setFraudWhen}
          onSelectIssue={setIssue}
        />

        <Field
          label={t(`fix.newCase.labels.${companyKey}`)}
          onChangeText={setCompany}
          value={company}
        />
        <Field
          keyboardType="numeric"
          label={t('fix.newCase.labels.amount')}
          onChangeText={setAmount}
          value={amount}
        />
        <Field
          label={t(`fix.newCase.labels.${refKey}`)}
          onChangeText={setReference}
          value={reference}
        />
        <DateField onChangeDate={setIncidentDate} value={incidentDate} />
        <Field
          label={t('fix.newCase.labels.note')}
          onChangeText={setNote}
          value={note}
        />

        <Button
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
});
