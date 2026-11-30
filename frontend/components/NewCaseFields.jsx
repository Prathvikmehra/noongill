// This file renders the detail inputs for the New Case form (company, amount, ref, date, note).
// Includes a Paste button on Reference Number that reads the clipboard only when tapped.
// Extracting these fields keeps the New Case screen short and under 120 lines.

import React, { useMemo, useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import AppText from './AppText';
import Field from './Field';
import DateField from './DateField';
import { t } from '../data/strings';
import { useColors } from '../utils/ThemeContext';

const makeStyles = (colors) =>
  StyleSheet.create({
    pasteBtn: {
      minHeight: 48,
      minWidth: 48,
      paddingHorizontal: 12,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
    },
    emptyNote: { marginTop: -10, marginBottom: 12, color: colors.muted },
  });

export default function NewCaseFields({ form, set, suffix }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [emptyMsg, setEmptyMsg] = useState(false);

  const onPaste = async () => {
    try {
      const raw = await Clipboard.getStringAsync();
      const trimmed = typeof raw === 'string' ? raw.trim() : '';
      if (!trimmed) {
        setEmptyMsg(true);
        return;
      }
      setEmptyMsg(false);
      set('reference')(trimmed);
    } catch {
      setEmptyMsg(true);
    }
  };

  const pasteBtn = (
    <TouchableOpacity
      accessibilityLabel={t('common.paste')}
      accessibilityRole="button"
      onPress={onPaste}
      style={styles.pasteBtn}
      testID="paste-ref-btn"
    >
      <Ionicons color={colors.primary} name="clipboard-outline" size={20} />
      <AppText bold color={colors.primary} size="caption">
        {t('common.paste')}
      </AppText>
    </TouchableOpacity>
  );

  return (
    <>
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
        onChangeText={(val) => {
          setEmptyMsg(false);
          set('reference')(val);
        }}
        rightElement={pasteBtn}
        value={form.reference}
      />
      {emptyMsg ? (
        <AppText size="caption" style={styles.emptyNote}>
          {t('fix.newCase.clipboardEmpty')}
        </AppText>
      ) : null}
      <DateField onChangeDate={set('incidentDate')} value={form.incidentDate} />
      <Field
        label={t('fix.newCase.labels.note')}
        onChangeText={set('note')}
        value={form.note}
      />
    </>
  );
}
