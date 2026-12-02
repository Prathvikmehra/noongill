// This file renders the person chips, safety warning, and spending summary above MedicineCard rows.
// Extracted from app/(tabs)/find/medicine.jsx so the FlatList screen stays concise and <=120 lines.
// Uses PeopleChips, Card, AppText, money.js, medicineMath.js, and strings.

import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Card from './Card';
import AppText from './AppText';
import PeopleChips from './PeopleChips';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';
import { showRupees } from '../utils/money';

export default function MedicineListHeader({
  people,
  selectedId,
  list,
  summary,
}) {
  const colors = useColors();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        safetyCard: { borderColor: colors.primary },
        savingLine: { marginTop: 4, color: colors.success },
        sub: { marginTop: 4, color: colors.muted },
      }),
    [colors]
  );

  return (
    <>
      <PeopleChips
        onAddPress={() => router.push('/find/person')}
        onSelect={(id) => router.setParams({ personId: id })}
        people={people}
        selectedId={selectedId}
      />
      <Card style={styles.safetyCard}>
        <AppText size="caption">{t('find.medicine.safetyNotice')}</AppText>
      </Card>
      {list.length > 0 ? (
        <Card>
          <AppText accessibilityRole="header" bold size="subtitle">
            {`${t('find.medicine.spendingPrefix')} ${showRupees(summary.spend)} ${t('find.medicine.perMonthSuffix')}`}
          </AppText>
          {summary.saving > 0 ? (
            <>
              <AppText size="body" style={styles.savingLine}>
                {`${t('find.medicine.couldSavePrefix')} ${showRupees(summary.saving)} ${t('find.medicine.perMonthSuffix')}`}
              </AppText>
              <AppText size="caption" style={styles.sub}>
                {`${t('find.medicine.yearlyDiffPrefix')} ${showRupees(summary.yearlySaving)}`}
              </AppText>
            </>
          ) : null}
        </Card>
      ) : (
        <Card>
          <AppText bold size="subtitle">
            {t('find.medicine.emptyTitle')}
          </AppText>
          <AppText size="caption" style={styles.sub}>
            {t('find.medicine.emptySubtitle')}
          </AppText>
        </Card>
      )}
    </>
  );
}
