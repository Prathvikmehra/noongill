// This file renders a single unclaimed-money place card with its coverage summary and status pill.
// It uses TouchableOpacity, View, AppText, and colors.js with at least 48dp touch height.
// Extracted from MoneyRadarScreen so the screen file stays well under 120 lines.

import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { useLocalize } from '../utils/useLocalize';
import { t } from '../data/strings';

function statusLabel(status) {
  const map = {
    notChecked: t('find.money.statuses.notChecked'),
    nothing: t('find.money.statuses.nothing'),
    found: t('find.money.statuses.found'),
    claimStarted: t('find.money.statuses.claimStarted'),
    received: t('find.money.statuses.received'),
  };
  return map[status] || map.notChecked;
}

export default function PlaceListItem({ place, status, onPress }) {
  const colors = useColors();
  const localize = useLocalize();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <TouchableOpacity
      accessibilityRole="button"
      onPress={onPress}
      style={styles.card}
    >
      <AppText bold size="subtitle">
        {localize(place.name)}
      </AppText>
      <AppText size="caption" style={styles.covers}>
        {localize(place.covers)}
      </AppText>
      <View style={styles.pill}>
        <AppText bold color={colors.primary} size="caption">
          {statusLabel(status)}
        </AppText>
      </View>
    </TouchableOpacity>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 16,
      marginBottom: 12,
      minHeight: 48,
    },
    covers: { marginTop: 4, color: colors.muted },
    pill: {
      alignSelf: 'flex-start',
      marginTop: 10,
      backgroundColor: colors.background,
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderWidth: 1,
      borderColor: colors.border,
    },
  });
