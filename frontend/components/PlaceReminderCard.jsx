// This file renders the 7-day follow-up reminder button on an unclaimed-money Place screen.
// It checks whether global reminders are enabled in Settings before saving a followUp date.
// Used by app/(tabs)/find/place.jsx with useReminders, dates.js helpers, and strings.

import React, { useMemo, useState } from 'react';
import { StyleSheet } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import Button from './Button';
import { t } from '../data/strings';
import { useColors } from '../utils/ThemeContext';
import { useReminders } from '../utils/RemindersContext';
import { addDays, showDate, todayText } from '../utils/dates';

const makeStyles = (colors) =>
  StyleSheet.create({
    ok: { marginTop: 8, color: colors.success, textAlign: 'center' },
    err: { marginTop: 8, color: colors.danger, textAlign: 'center' },
  });

export default function PlaceReminderCard({ followUp, onSetFollowUp }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { enabled } = useReminders();
  const [offError, setOffError] = useState(false);

  const onPress = () => {
    if (!enabled) {
      setOffError(true);
      return;
    }
    setOffError(false);
    onSetFollowUp(addDays(todayText(), 7));
  };

  return (
    <Card>
      <Button
        onPress={onPress}
        title={t('find.place.remindButton')}
        variant="quiet"
      />
      {offError ? (
        <AppText bold size="caption" style={styles.err}>
          {t('find.place.remindOffError')}
        </AppText>
      ) : null}
      {enabled && followUp && !offError ? (
        <AppText bold size="caption" style={styles.ok}>
          {t('find.place.remindSet').replace('{date}', showDate(followUp))}
        </AppText>
      ) : null}
    </Card>
  );
}
