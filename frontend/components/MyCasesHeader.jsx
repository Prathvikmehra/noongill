// This file renders the header and empty/loading cards for the My Cases screen.
// Extracted from app/(tabs)/fix/my-cases.jsx so every file stays concise and under 120 lines.
// Uses Card, AppText, Button, useColors, strings, and expo-router.

import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Card from './Card';
import AppText from './AppText';
import Button from './Button';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';

export default function MyCasesHeader({ loaded, count }) {
  const colors = useColors();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        sub: { marginTop: 4 },
        emptyDesc: { marginTop: 6, marginBottom: 16, color: colors.ink },
      }),
    [colors]
  );

  return (
    <>
      <Card>
        <AppText bold size="title">
          {t('fix.myCases.title')}
        </AppText>
        <AppText size="body" style={styles.sub}>
          {t('fix.myCases.subtitle')}
        </AppText>
      </Card>
      {!loaded ? (
        <Card>
          <AppText size="body">{t('fix.myCases.loading')}</AppText>
        </Card>
      ) : count === 0 ? (
        <Card>
          <AppText accessibilityRole="header" bold size="subtitle">
            {t('fix.myCases.emptyTitle')}
          </AppText>
          <AppText size="body" style={styles.emptyDesc}>
            {t('fix.myCases.emptySubtitle')}
          </AppText>
          <Button
            onPress={() => router.push('/fix/new-case')}
            title={t('fix.myCases.startCase')}
            variant="primary"
          />
        </Card>
      ) : null}
    </>
  );
}
