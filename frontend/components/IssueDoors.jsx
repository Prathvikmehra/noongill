// This file renders the four large dispute door cards on the Fix home screen.
// It uses TouchableOpacity, View, AppText, Ionicons, colors, and strings.js.
// It is used by fix/index.jsx to route the user into a new problem case.

import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { useLocalize } from '../utils/useLocalize';
import { t } from '../data/strings';

const ISSUES = [
  { issue: 'refund', icon: 'return-up-back-outline' },
  { issue: 'fraud', icon: 'shield-outline' },
  { issue: 'bank', icon: 'business-outline' },
  { issue: 'insurance', icon: 'document-text-outline' },
];

export default function IssueDoors({ ladders, loading, onSelect }) {
  const colors = useColors();
  const localize = useLocalize();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const ladderMap = Object.fromEntries(
    (ladders || []).map((l) => [l.issue, localize(l.title)])
  );

  const getTitle = (key) => {
    if (ladderMap[key]) return ladderMap[key];
    return loading ? t('common.loading') : t('common.notLoadedYet');
  };

  return (
    <View style={styles.doors}>
      {ISSUES.map((item) => (
        <TouchableOpacity
          accessibilityRole="button"
          key={item.issue}
          onPress={() => onSelect(item.issue)}
          style={styles.door}
        >
          <Ionicons color={colors.primary} name={item.icon} size={32} />
          <AppText bold size="subtitle" style={styles.doorTitle}>
            {getTitle(item.issue)}
          </AppText>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    doors: { gap: 12, marginBottom: 16 },
    door: {
      backgroundColor: colors.surface,
      padding: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
      minHeight: 64,
      flexDirection: 'row',
      alignItems: 'center',
    },
    doorTitle: { marginLeft: 14, flex: 1 },
  });
