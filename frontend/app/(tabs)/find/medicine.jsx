// This file displays a person's medicine spending summary, medicine FlatList, and store links.
// FlatList builds only visible medicine cards so large household lists stay fast and responsive.
// Tapping + Add medicine or a card opens MedicineFormScreen for full-screen entry.

import React, { useMemo } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import Button from '../../../components/Button';
import MedicineCard from '../../../components/MedicineCard';
import MedicineListHeader from '../../../components/MedicineListHeader';
import NearStoreCard from '../../../components/NearStoreCard';
import { useColors } from '../../../utils/ThemeContext';
import { t } from '../../../data/strings';
import { usePeople } from '../../../utils/PeopleContext';
import { useMedicines } from '../../../utils/MedicineContext';
import useContent from '../../../utils/useContent';
import { totals } from '../../../utils/medicineMath';

export default function MedicineScreen() {
  const colors = useColors();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        safeArea: { flex: 1, backgroundColor: colors.background },
        content: { padding: 16, paddingBottom: 32 },
      }),
    [colors]
  );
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
    <SafeAreaView
      edges={['left', 'right', 'bottom']}
      style={styles.safeArea}
      testID="screen-root"
    >
      <FlatList
        contentContainerStyle={styles.content}
        data={list}
        initialNumToRender={10}
        keyExtractor={(med) => med.id}
        ListFooterComponent={
          <>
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
          </>
        }
        ListHeaderComponent={
          <MedicineListHeader
            list={list}
            people={people}
            selectedId={selectedId}
            summary={summary}
          />
        }
        maxToRenderPerBatch={10}
        renderItem={({ item: med }) => (
          <MedicineCard
            med={med}
            onPress={() =>
              router.push({
                pathname: '/find/medicine-form',
                params: { personId: selectedId, medicineId: med.id },
              })
            }
          />
        )}
        showsVerticalScrollIndicator={false}
        windowSize={5}
      />
    </SafeAreaView>
  );
}
