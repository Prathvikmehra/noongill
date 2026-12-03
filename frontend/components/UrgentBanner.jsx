// This file displays an urgent red-surface reminder for recent unresolved fraud cases.
// Date.now() gives the current time in milliseconds since 1970 to measure a real 24-hour window.
// It uses useState, View, TouchableOpacity, AppText, colors, strings, and openPhone.

import React, { useMemo, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';
import { openPhone } from '../utils/links';

const DAY_MS = 24 * 60 * 60 * 1000;
const RECENT = ['hour', 'today', 'yesterday'];

export default function UrgentBanner({ caseItem, phone }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  // Capture mount timestamp once via lazy initializer so render stays pure for React Compiler
  const [nowMs] = useState(() => Date.now());

  if (!caseItem || caseItem.issue !== 'fraud' || caseItem.resolvedOn) {
    return null;
  }
  const hasRecentMs =
    nowMs !== null &&
    typeof caseItem.createdAtMs === 'number' &&
    nowMs - caseItem.createdAtMs < DAY_MS;
  if (!hasRecentMs) return null;

  const isRecent = RECENT.includes(caseItem.fraudWhen);
  const msg = isRecent
    ? t('fix.caseDetails.urgentRecent')
    : t('fix.caseDetails.urgentEarlier');

  return (
    <View accessibilityLiveRegion="polite" style={styles.banner}>
      <AppText bold size="body" style={styles.text}>
        {msg}
      </AppText>
      {phone ? (
        <TouchableOpacity
          accessibilityLabel={`${t('fix.caseDetails.callButtonPrefix')} ${phone}`}
          accessibilityRole="button"
          onPress={() => openPhone(phone)}
          style={styles.btn}
        >
          <AppText bold color={colors.surface} size="body">
            {`${t('fix.caseDetails.callButtonPrefix')} ${phone}`}
          </AppText>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    banner: {
      backgroundColor: colors.dangerSurface,
      borderWidth: 1,
      borderColor: colors.danger,
      borderRadius: 14,
      padding: 16,
      marginBottom: 16,
    },
    text: { color: colors.danger, marginBottom: 12 },
    btn: {
      backgroundColor: colors.danger,
      borderRadius: 12,
      minHeight: 48,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 12,
      paddingHorizontal: 20,
    },
  });
