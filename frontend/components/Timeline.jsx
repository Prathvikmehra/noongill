// This file renders the visual escalation timeline ladder showing past, current, and upcoming stages.
// It uses Card, AppText, View from react-native and theme tokens from colors.js.
// It is used by the case details screen to give users a clear overview of dispute escalation.

import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { useLocalize } from '../utils/useLocalize';
import { t } from '../data/strings';

export default function Timeline({ steps, active, loading }) {
  const colors = useColors();
  const localize = useLocalize();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const list = Array.isArray(steps) ? steps : [];

  return (
    <Card>
      <AppText accessibilityRole="header" bold size="subtitle">
        {t('fix.caseDetails.escalationTitle')}
      </AppText>
      {loading ? (
        <AppText size="body" style={styles.info}>
          {t('common.loading')}
        </AppText>
      ) : list.length === 0 ? (
        <AppText size="body" style={styles.info}>
          {t('fix.caseDetails.stepsNotLoaded')}
        </AppText>
      ) : (
        list.map((s, idx) => {
          const isDone = active && s.dayOffset < active.dayOffset;
          const isNow = active && s.id === active.id;
          const mark = isDone
            ? t('fix.caseDetails.timelineDone')
            : isNow
              ? t('fix.caseDetails.timelineNow')
              : t('fix.caseDetails.timelineUpcoming');
          return (
            <View key={s.id || idx} style={styles.row}>
              <View style={[styles.dot, isNow && styles.dotActive]} />
              <View style={styles.content}>
                <AppText bold size="body">
                  {localize(s.who)} ({t('fix.caseDetails.dayCount')}{' '}
                  {s.dayOffset}+)
                </AppText>
                <AppText size="caption" style={styles.status}>
                  [{mark}]
                </AppText>
              </View>
            </View>
          );
        })
      )}
    </Card>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    info: { marginTop: 8, color: colors.muted },
    row: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
    dot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: colors.border,
      marginRight: 10,
    },
    dotActive: { backgroundColor: colors.action },
    content: { flex: 1 },
    status: { color: colors.muted },
  });
