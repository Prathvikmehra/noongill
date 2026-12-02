// This file shows recovered-money progress and open-cases count on the Fix home screen.
// It uses TouchableOpacity, View, Ionicons, AppText, colors, strings, and money formatting.
// Keeping this status strip separate keeps the Fix home screen short and easy to read.

import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';
import { parseAmount, showRupees } from '../utils/money';

export default function FixStatusStrip({ cases }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const openCases = (cases || []).filter((c) => !c.resolvedOn);
  const totalRecovered = (cases || []).reduce((sum, c) => {
    if (!c.resolvedOn) return sum;
    const amt = parseAmount(c.recovered);
    return amt !== null ? sum + amt : sum;
  }, 0);

  return (
    <>
      {totalRecovered > 0 && (
        <View style={styles.recoveredCard}>
          <AppText bold size="body" style={styles.recoveredText}>
            {`${t('fix.recoveredSoFar')} ${showRupees(totalRecovered)}`}
          </AppText>
        </View>
      )}
      {openCases.length > 0 && (
        <TouchableOpacity
          accessibilityRole="button"
          onPress={() => router.push('/fix/my-cases')}
          style={styles.openCard}
        >
          <Ionicons
            color={colors.primary}
            name="folder-open-outline"
            size={24}
          />
          <AppText bold size="body" style={styles.openText}>
            {openCases.length === 1
              ? t('fix.openCasesSingle')
              : `${t('fix.openCasesManyPrefix')} ${openCases.length} ${t('fix.openCasesPlural')}`}
          </AppText>
        </TouchableOpacity>
      )}
    </>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    recoveredCard: {
      backgroundColor: colors.surface,
      padding: 14,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.success,
      marginBottom: 12,
    },
    recoveredText: { color: colors.success },
    openCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      padding: 14,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.primary,
      marginBottom: 16,
      minHeight: 48,
    },
    openText: { marginLeft: 10, color: colors.primary },
  });
