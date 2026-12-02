// This file displays a calm top guidance strip on the New Case screen based on routing params.
// It handles a single guessed issue (with Change it), two suggested candidates, or unmatched notes.
// If fraud is one of two candidates, it offers a Call 1930 button using the number from contacts.

import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from './AppText';
import Card from './Card';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';
import { openPhone } from '../utils/links';

function issueName(key) {
  const names = {
    refund: t('fix.issues.refund'),
    fraud: t('fix.issues.fraud'),
    bank: t('fix.issues.bank'),
    insurance: t('fix.issues.insurance'),
  };
  return names[key] || '';
}

export default function NewCaseStrip({
  mode,
  issue,
  candidates,
  phone,
  onClearIssue,
}) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  if (mode === 'guess' && issue) {
    return (
      <View style={styles.strip}>
        <AppText size="caption" style={styles.text}>
          {`${t('fix.newCase.soundsLikePrefix')} ${issueName(issue)}`}
        </AppText>
        <TouchableOpacity
          accessibilityRole="button"
          onPress={onClearIssue}
          style={styles.link}
        >
          <AppText bold color={colors.primary} size="caption">
            {t('fix.newCase.changeIt')}
          </AppText>
        </TouchableOpacity>
      </View>
    );
  }

  if (mode === 'suggest' && candidates.length === 2) {
    const first = issueName(candidates[0]);
    const second = issueName(candidates[1]);
    const hasFraud = candidates.includes('fraud');
    const line = `${t('fix.newCase.couldBePrefix')} ${first} ${t('fix.newCase.orWord')} ${second}. ${t('fix.newCase.pickFits')}`;
    return (
      <Card style={hasFraud && styles.warnStrip}>
        <AppText bold size="caption">
          {line}
        </AppText>
        {hasFraud && phone ? (
          <View style={styles.fraudBox}>
            <AppText size="caption" style={styles.fraudNote}>
              {`${t('fix.newCase.fraudSafetyPrefix')} ${phone} ${t('fix.newCase.fraudSafetySuffix')}`}
            </AppText>
            <TouchableOpacity
              accessibilityRole="button"
              onPress={() => openPhone(phone)}
              style={styles.callBtn}
            >
              <AppText bold color={colors.surface} size="body">
                {`${t('fix.newCase.callPrefix')} ${phone}`}
              </AppText>
            </TouchableOpacity>
          </View>
        ) : null}
      </Card>
    );
  }

  return mode === 'unmatched' ? (
    <Card>
      <AppText size="caption">{t('fix.newCase.pickIssueHint')}</AppText>
    </Card>
  ) : null;
}

const makeStyles = (colors) =>
  StyleSheet.create({
    strip: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.primary,
      borderRadius: 12,
      paddingHorizontal: 14,
      paddingVertical: 8,
      marginBottom: 14,
    },
    warnStrip: {
      backgroundColor: colors.dangerSurface,
      borderColor: colors.danger,
    },
    text: { flex: 1, marginRight: 8 },
    link: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 8 },
    fraudBox: { marginTop: 10 },
    fraudNote: { color: colors.danger, marginBottom: 8 },
    callBtn: {
      backgroundColor: colors.danger,
      borderRadius: 10,
      minHeight: 48,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 16,
    },
  });
