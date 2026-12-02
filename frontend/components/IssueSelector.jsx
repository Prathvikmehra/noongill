// This file renders selectable issue cards and fraud timeline chips with large touch targets.
// It uses TouchableOpacity, View, and AppText from react-native and theme tokens from colors.js.
// It is used by the new-case creation form to configure problem category and timing.

import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';

const ISSUES = ['refund', 'fraud', 'bank', 'insurance'];

export default function IssueSelector({
  issue,
  onSelectIssue,
  fraudWhen,
  onSelectFraudWhen,
  highlighted = [],
}) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const fraudChoices = [
    { id: 'hour', label: t('fix.newCase.fraudWhenOptions.hour') },
    { id: 'today', label: t('fix.newCase.fraudWhenOptions.today') },
    { id: 'yesterday', label: t('fix.newCase.fraudWhenOptions.yesterday') },
    { id: 'earlier', label: t('fix.newCase.fraudWhenOptions.earlier') },
  ];

  return (
    <View style={styles.container}>
      <AppText bold size="caption" style={styles.label}>
        {t('fix.newCase.selectIssue')}
      </AppText>
      <View style={styles.row}>
        {ISSUES.map((key) => (
          <TouchableOpacity
            accessibilityRole="radio"
            accessibilityState={{ selected: issue === key }}
            key={key}
            onPress={() => onSelectIssue(key)}
            style={[
              styles.chip,
              highlighted.includes(key) && styles.chipHighlighted,
              issue === key && styles.chipActive,
            ]}
          >
            <AppText bold size="caption">
              {t(`fix.issues.${key}`)}
            </AppText>
          </TouchableOpacity>
        ))}
      </View>

      {issue === 'fraud' ? (
        <View style={styles.fraudBlock}>
          <AppText bold size="caption" style={styles.label}>
            {t('fix.newCase.fraudWhenTitle')}
          </AppText>
          <View style={styles.row}>
            {fraudChoices.map((f) => (
              <TouchableOpacity
                accessibilityRole="radio"
                accessibilityState={{ selected: fraudWhen === f.id }}
                key={f.id}
                onPress={() => onSelectFraudWhen(f.id)}
                style={[styles.chip, fraudWhen === f.id && styles.chipActive]}
              >
                <AppText size="caption">{f.label}</AppText>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : null}
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    container: { marginBottom: 6 },
    label: { marginBottom: 8, marginTop: 4 },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
    chip: {
      backgroundColor: colors.surface,
      paddingHorizontal: 12,
      paddingVertical: 10,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.border,
      minHeight: 48,
      justifyContent: 'center',
      alignItems: 'center',
    },
    chipHighlighted: { borderColor: colors.action, borderWidth: 2 },
    chipActive: { backgroundColor: colors.border, borderColor: colors.primary },
    fraudBlock: { marginTop: 4 },
  });
