// This file renders a calm two-part note when the selected person has relation 'passed'.
// It displays a gentle condolence line followed by practical legal-heir and certificate guidance.
// Used at the top of MoneyRadarScreen and PlaceScreen with soft palette colours and no emojis.

import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';

export default function PassedNoteCard() {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <Card style={styles.card}>
      <AppText bold size="body" style={styles.sympathy}>
        {t('find.money.passedSympathy')}
      </AppText>
      <AppText size="caption" style={styles.practical}>
        {t('find.money.passedNote')}
      </AppText>
    </Card>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    card: { borderColor: colors.border, backgroundColor: colors.surface },
    sympathy: { color: colors.ink, marginBottom: 6 },
    practical: { color: colors.muted },
  });
