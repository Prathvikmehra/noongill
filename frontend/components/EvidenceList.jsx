// This file renders an interactive evidence checklist for a problem case with large touch targets.
// It uses Card, AppText, TouchableOpacity, View, and Ionicons for accessible checkbox toggles.
// It is used by the case details screen to track required supporting documents.

import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from './Card';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';

export default function EvidenceList({
  evidenceList,
  evidenceMap,
  loading,
  onToggle,
}) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const list = Array.isArray(evidenceList) ? evidenceList : [];
  const readyCount = list.filter((e) => evidenceMap[e]).length;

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
        list.map((e, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => onToggle(e)}
            style={styles.row}
          >
            <Ionicons
              color={evidenceMap[e] ? colors.success : colors.muted}
              name={evidenceMap[e] ? 'checkbox-outline' : 'square-outline'}
              size={24}
            />
            <AppText size="body" style={styles.text}>
              {e}
            </AppText>
          </TouchableOpacity>
        ))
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
