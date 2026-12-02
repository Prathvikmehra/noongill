// This file lets the user update a place's search/claim status, optional amount, and note.
// The Amount field appears only when money is marked Found, Claim started, or Money received.
// Extracted from PlaceScreen so both files stay clear, modular, and under 120 lines.

import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import Field from './Field';
import Button from './Button';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';

const STATUS_LIST = [
  'notChecked',
  'nothing',
  'found',
  'claimStarted',
  'received',
];
const AMOUNT_STATUSES = ['found', 'claimStarted', 'received'];

export default function PlaceStatusCard({
  status,
  amount,
  note,
  savedNotice,
  onStatusChange,
  onAmountChange,
  onNoteChange,
  onSave,
}) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const statusText = {
    notChecked: t('find.money.statuses.notChecked'),
    nothing: t('find.money.statuses.nothing'),
    found: t('find.money.statuses.found'),
    claimStarted: t('find.money.statuses.claimStarted'),
    received: t('find.money.statuses.received'),
  };

  return (
    <Card>
      <AppText accessibilityRole="header" bold size="subtitle">
        {t('find.place.statusTitle')}
      </AppText>
      <View style={styles.chipRow}>
        {STATUS_LIST.map((key) => (
          <TouchableOpacity
            accessibilityRole="radio"
            accessibilityState={{ selected: status === key }}
            key={key}
            onPress={() => onStatusChange(key)}
            style={[styles.chip, status === key && styles.chipActive]}
          >
            <AppText bold={status === key} size="caption">
              {statusText[key]}
            </AppText>
          </TouchableOpacity>
        ))}
      </View>
      {AMOUNT_STATUSES.includes(status) ? (
        <Field
          keyboardType="numeric"
          label={t('find.place.amountLabel')}
          onChangeText={onAmountChange}
          placeholder={t('find.place.amountPlaceholder')}
          value={amount}
        />
      ) : null}
      <Field
        label={t('find.place.noteLabel')}
        onChangeText={onNoteChange}
        placeholder={t('find.place.notePlaceholder')}
        value={note}
      />
      <Button
        onPress={onSave}
        title={t('find.place.saveButton')}
        variant="primary"
      />
      {savedNotice ? (
        <AppText bold size="caption" style={styles.saved}>
          {t('find.place.savedMessage')}
        </AppText>
      ) : null}
    </Card>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    chipRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginVertical: 10,
    },
    chip: {
      minHeight: 48,
      paddingHorizontal: 12,
      paddingVertical: 10,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      justifyContent: 'center',
    },
    chipActive: { backgroundColor: colors.border, borderColor: colors.primary },
    saved: { marginTop: 8, textAlign: 'center', color: colors.success },
  });
