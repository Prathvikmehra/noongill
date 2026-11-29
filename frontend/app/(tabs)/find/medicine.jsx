// This file displays a person's medicine spending summary, safety notice, medicine list, and store links.
// It uses PeopleContext, MedicineContext, useContent('contacts'), medicineMath.js, PeopleChips, and NearStoreCard.
// Tapping + Add medicine or an existing card opens MedicineFormScreen for full-screen entry.

import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import PeopleChips from '../../../components/PeopleChips';
import MedicineCard from '../../../components/MedicineCard';
import NearStoreCard from '../../../components/NearStoreCard';
import { useColors } from '../../../utils/ThemeContext';
import { t } from '../../../data/strings';
import { usePeople } from '../../../utils/PeopleContext';
import { useMedicines } from '../../../utils/MedicineContext';
import useContent from '../../../utils/useContent';
import { showRupees } from '../../../utils/money';
import { totals } from '../../../utils/medicineMath';

export default function MedicineScreen() {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { personId: paramId } = useLocalSearchParams();
  const { people } = usePeople();
  const { medicines } = useMedicines();
  const { items: contacts } = useContent('contacts');
  const rawId = typeof paramId === 'string' ? paramId : 'me';
  const selectedId = people.some((p) => p.id === rawId) ? rawId : 'me';

  const list = (medicines || []).filter((m) => m.personId === selectedId);
  const summary = totals(list);
  const janaushadhi = (contacts || []).find((c) => c.id === 'janaushadhi');

  return (
    <Screen>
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
          <AppText bold size="subtitle">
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
      {list.map((med) => (
        <MedicineCard
          key={med.id}
          med={med}
          onPress={() =>
            router.push({
              pathname: '/find/medicine-form',
              params: { personId: selectedId, medicineId: med.id },
            })
          }
        />
      ))}
      <Button
        onPress={() =>
          router.push({
            pathname: '/find/medicine-form',
            params: { personId: selectedId },
          })
        }
        title={t('find.medicine.addButton')}
        variant="primary"
      />
      <NearStoreCard contact={janaushadhi} />
    </Screen>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    safetyCard: { borderColor: colors.primary },
    savingLine: { marginTop: 4, color: colors.success },
    sub: { marginTop: 4, color: colors.muted },
  });
