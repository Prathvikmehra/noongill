// This file renders the Money radar with person chips and place cards for the selected person.
// It uses PeopleContext, MoneyContext, useContent('places'), PeopleChips, and PlaceListItem.
// For a passed-away relative it displays a gentle reminder about death certificate and heir proof.

import React from 'react';
import { Alert, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import PeopleChips from '../../../components/PeopleChips';
import PlaceListItem from '../../../components/PlaceListItem';
import colors from '../../../data/colors';
import { t } from '../../../data/strings';
import useContent from '../../../utils/useContent';
import { usePeople } from '../../../utils/PeopleContext';
import { useMoney } from '../../../utils/MoneyContext';

export default function MoneyRadarScreen() {
  const { personId: paramId } = useLocalSearchParams();
  const { people, removePerson } = usePeople();
  const { getRecord } = useMoney();
  const { items: places, safetyTip, loading } = useContent('places');
  const list = Array.isArray(places) ? places : [];

  const rawId = typeof paramId === 'string' ? paramId : 'me';
  const selectedId = people.some((p) => p.id === rawId) ? rawId : 'me';
  const activePerson = people.find((p) => p.id === selectedId) || people[0];

  const onRemove = () => {
    if (!activePerson || activePerson.id === 'me') return;
    const msg = `${t('find.money.removePrefix')} ${activePerson.name}? ${t('find.money.removeSuffix')}`;
    Alert.alert('', msg, [
      { text: t('find.money.removeCancel'), style: 'cancel' },
      {
        text: t('find.money.removeConfirm'),
        style: 'destructive',
        onPress: () => {
          removePerson(activePerson.id);
          router.setParams({ personId: 'me' });
        },
      },
    ]);
  };

  return (
    <Screen>
      {safetyTip ? (
        <Card>
          <AppText bold size="caption">
            {t('find.money.safetyTipTitle')}
          </AppText>
          <AppText size="body" style={styles.tipText}>
            {safetyTip}
          </AppText>
        </Card>
      ) : null}
      <PeopleChips
        onAddPress={() => router.push('/find/person')}
        onSelect={(id) => router.setParams({ personId: id })}
        people={people}
        selectedId={selectedId}
      />
      {activePerson && activePerson.relation === 'passed' ? (
        <Card style={styles.noteCard}>
          <AppText size="caption">{t('find.money.passedNote')}</AppText>
        </Card>
      ) : null}
      {loading ? (
        <AppText size="body">{t('find.money.loading')}</AppText>
      ) : list.length === 0 ? (
        <AppText size="body">{t('find.money.notLoadedYet')}</AppText>
      ) : (
        list.map((place) => (
          <PlaceListItem
            key={place.id}
            onPress={() =>
              router.push({
                pathname: '/find/place',
                params: { placeId: place.id, personId: selectedId },
              })
            }
            place={place}
            status={getRecord(selectedId, place.id).status}
          />
        ))
      )}
      {selectedId !== 'me' ? (
        <Button
          onPress={onRemove}
          title={t('find.money.removeButton')}
          variant="quiet"
        />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  tipText: { marginTop: 4 },
  noteCard: { borderColor: colors.primary },
});
