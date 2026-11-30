// This file shows one unclaimed-money place guide and lets the person save status updates.
// It delegates guide rendering to PlaceGuideCard, status to PlaceStatusCard, and reminders to PlaceReminderCard.
// Route parameters placeId and personId choose which place and household member to update.

import React, { useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import Screen from '../../../components/Screen';
import AppText from '../../../components/AppText';
import PlaceGuideCard from '../../../components/PlaceGuideCard';
import PlaceStatusCard from '../../../components/PlaceStatusCard';
import PlaceReminderCard from '../../../components/PlaceReminderCard';
import PassedNoteCard from '../../../components/PassedNoteCard';
import { t } from '../../../data/strings';
import useContent from '../../../utils/useContent';
import { useMoney } from '../../../utils/MoneyContext';
import { usePeople } from '../../../utils/PeopleContext';

const strParam = (v) => (typeof v === 'string' ? v : '');

export default function PlaceScreen() {
  const params = useLocalSearchParams();
  const placeId = strParam(params.placeId);
  const personId = strParam(params.personId) || 'me';
  const { items: places } = useContent('places');
  const { items: contacts } = useContent('contacts');
  const { people } = usePeople();
  const { getRecord, setRecord } = useMoney();
  const savedRecord = getRecord(personId, placeId);
  const person = people.find((p) => p.id === personId);

  const [status, setStatus] = useState(savedRecord.status);
  const [amount, setAmount] = useState(savedRecord.amount);
  const [note, setNote] = useState(savedRecord.note);
  const [followUp, setFollowUp] = useState(savedRecord.followUp);
  const [savedNotice, setSavedNotice] = useState(false);

  const place = (places || []).find((p) => p.id === placeId);
  const contact = (contacts || []).find((c) => c.id === place?.contactId);

  if (!place) {
    return (
      <Screen>
        <AppText size="body">{t('find.place.notLoaded')}</AppText>
      </Screen>
    );
  }

  return (
    <Screen>
      {person && person.relation === 'passed' ? <PassedNoteCard /> : null}
      <PlaceGuideCard contact={contact} place={place} />
      <PlaceStatusCard
        amount={amount}
        note={note}
        onAmountChange={(val) => {
          setAmount(val);
          setSavedNotice(false);
        }}
        onNoteChange={(val) => {
          setNote(val);
          setSavedNotice(false);
        }}
        onSave={() => {
          setRecord(personId, placeId, { status, amount, note, followUp });
          setSavedNotice(true);
        }}
        onStatusChange={(val) => {
          setStatus(val);
          setSavedNotice(false);
        }}
        savedNotice={savedNotice}
        status={status}
      />
      <PlaceReminderCard
        followUp={followUp}
        onSetFollowUp={(dateText) => {
          setFollowUp(dateText);
          setRecord(personId, placeId, {
            status,
            amount,
            note,
            followUp: dateText,
          });
        }}
      />
    </Screen>
  );
}
