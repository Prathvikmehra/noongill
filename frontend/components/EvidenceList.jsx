// This file renders an interactive evidence checklist for a problem case with large touch targets.
// It uses Card, AppText, TouchableOpacity, View, and Ionicons for accessible checkbox toggles.
// It is used by the case details screen to track required supporting documents.

import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from './Card';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { evidenceKey } from '../utils/localize';
import { useLocalize } from '../utils/useLocalize';
import { t } from '../data/strings';

export default function EvidenceList({
  evidenceList,
  evidenceMap,
  loading,
  onToggle,
}) {
  const colors = useColors();
  const localize = useLocalize();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const list = Array.isArray(evidenceList) ? evidenceList : [];
  const readyCount = list.filter((e) => evidenceMap[evidenceKey(e)]).length;

  return (
    <Card>
      <View style={styles.header}>
        <AppText bold size="subtitle">
          {t('fix.caseDetails.evidenceTitle')}
        </AppText>
        {!loading && list.length > 0 ? (
          <AppText size="caption">
            {`${readyCount} ${t('fix.caseDetails.evidenceOf')} ${list.length} ${t('fix.caseDetails.evidenceReady')}`}
          </AppText>
        ) : null}
      </View>
      {loading ? (
        <AppText size="body" style={styles.info}>
          {t('common.loading')}
        </AppText>
      ) : list.length === 0 ? (
        <AppText size="body" style={styles.info}>
          {t('fix.caseDetails.noEvidence')}
        </AppText>
      ) : (
        list.map((e, idx) => {
          const key = evidenceKey(e);
          return (
            <TouchableOpacity
              key={idx}
              onPress={() => onToggle(key)}
              style={styles.row}
            >
              <Ionicons
                color={evidenceMap[key] ? colors.success : colors.muted}
                name={evidenceMap[key] ? 'checkbox-outline' : 'square-outline'}
                size={24}
              />
              <AppText size="body" style={styles.text}>
                {localize(e)}
              </AppText>
            </TouchableOpacity>
          );
        })
      )}
    </Card>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    info: { color: colors.muted },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: 48,
      paddingVertical: 6,
    },
    text: { marginLeft: 10, flex: 1 },
  });
