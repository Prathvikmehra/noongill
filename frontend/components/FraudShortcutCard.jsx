// This file shows a compact emergency fraud shortcut card at the top of the Fix home screen.
// It uses colors.dangerSurface and calls openPhone from utils/links.js using the contacts number.
// Every tap target keeps at least 48dp height for panicked or first-time smartphone users.

import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';
import { openPhone } from '../utils/links';

export default function FraudShortcutCard({ phone, onSaveDetails }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const callLabel = phone
    ? `${t('fix.fraudShortcut.callPrefix')} ${phone}`
    : t('fix.fraudShortcut.phoneLoading');

  return (
    <View style={styles.card}>
      <AppText bold size="body" style={styles.heading}>
        {t('fix.fraudShortcut.heading')}
      </AppText>
      <AppText size="caption" style={styles.body}>
        {t('fix.fraudShortcut.body')}
      </AppText>
      <View style={styles.actions}>
        <TouchableOpacity
          accessibilityRole="button"
          disabled={!phone}
          onPress={() => openPhone(phone)}
          style={[styles.callBtn, !phone && styles.disabled]}
        >
          <AppText bold color={colors.surface} size="body">
            {callLabel}
          </AppText>
        </TouchableOpacity>
        <TouchableOpacity
          accessibilityRole="button"
          onPress={onSaveDetails}
          style={styles.saveLink}
        >
          <AppText bold color={colors.primary} size="caption">
            {t('fix.fraudShortcut.saveDetails')}
          </AppText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.dangerSurface,
      borderWidth: 1,
      borderColor: colors.danger,
      borderRadius: 14,
      padding: 14,
      marginBottom: 14,
    },
    heading: { color: colors.danger },
    body: { color: colors.ink, marginTop: 4, marginBottom: 10 },
    actions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    callBtn: {
      backgroundColor: colors.danger,
      borderRadius: 10,
      minHeight: 48,
      paddingHorizontal: 18,
      justifyContent: 'center',
      alignItems: 'center',
    },
    saveLink: {
      minHeight: 48,
      paddingHorizontal: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },
    disabled: { opacity: 0.6 },
  });
