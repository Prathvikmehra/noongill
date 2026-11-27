// This file renders an interactive evidence checklist for a problem case with large touch targets.
// It uses Card, AppText, TouchableOpacity, View, and Ionicons for accessible checkbox toggles.
// It is used by the case details screen to track required supporting documents.

import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from './Card';
import AppText from './AppText';
import colors from '../data/colors';
import { t } from '../data/strings';

export default function EvidenceList({ evidenceList, evidenceMap, onToggle }) {
  const readyCount = (evidenceList || []).filter((e) => evidenceMap[e]).length;

  return (
    <Card>
      <View style={styles.header}>
        <AppText bold size="subtitle">
          {t('caseDetails.evidenceTitle')}
        </AppText>
        <AppText size="caption">
          {readyCount} of {(evidenceList || []).length}{' '}
          {t('caseDetails.evidenceReady')}
        </AppText>
      </View>
      {(evidenceList || []).map((e, idx) => (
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
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    paddingVertical: 6,
  },
  text: { marginLeft: 10, flex: 1 },
});
