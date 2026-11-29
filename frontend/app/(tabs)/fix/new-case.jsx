// This file displays the full-screen new problem case form with adaptive issue labels.
// KeyboardAvoidingView with behavior undefined on Android allows the system window resize cleanly.
// It reads issue, note, suggest, and fraudWhen route parameters and renders a calm top strip.

import React, { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import IssueSelector from '../../../components/IssueSelector';
import NewCaseFields from '../../../components/NewCaseFields';
import NewCaseStrip from '../../../components/NewCaseStrip';
import { useColors } from '../../../utils/ThemeContext';
import { t } from '../../../data/strings';
import { useCases } from '../../../utils/CasesContext';
import useContent from '../../../utils/useContent';
import {
  getNewCaseStripMode,
  ISSUE_SUFFIX,
  parseNewCaseParams,
} from '../../../utils/caseParams';

export default function NewCaseScreen() {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const params = useLocalSearchParams();
  const parsed = parseNewCaseParams(params);
  const { addCase } = useCases();
  const { items: contacts } = useContent('contacts');
  const cyberPhone = (contacts || []).find(
    (c) => c.id === 'cybercrime-1930'
  )?.phone;
  const [dismissGuess, setDismissGuess] = useState(false);
  const [form, setForm] = useState(parsed.initialForm);

  const set = (key) => (val) => setForm((prev) => ({ ...prev, [key]: val }));
  const suffix = ISSUE_SUFFIX[form.issue] || 'Default';
  const clearIssue = () => {
    setDismissGuess(true);
    setForm((prev) => ({ ...prev, issue: '', fraudWhen: '' }));
  };
  const stripMode = getNewCaseStripMode({
    ...parsed,
    currentIssue: form.issue,
    dismissGuess,
  });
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
        <NewCaseStrip
          candidates={parsed.suggestList}
          issue={form.issue}
          mode={stripMode}
          onClearIssue={clearIssue}
          phone={cyberPhone}
        />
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
          highlighted={parsed.suggestList}
          issue={form.issue}
          onSelectFraudWhen={set('fraudWhen')}
          onSelectIssue={set('issue')}
        />
        <NewCaseFields form={form} set={set} suffix={suffix} />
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

const makeStyles = (colors) =>
  StyleSheet.create({
    container: { flex: 1 },
    subtitle: { marginTop: 4 },
    hint: { color: colors.muted, textAlign: 'center', marginBottom: 4 },
  });
