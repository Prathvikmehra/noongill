// This file handles the Pick from contacts flow with a plain explanation before asking permission.
// It uses expo-contacts to open the system picker and passes only the chosen display name back.
// Refusals or errors show a calm inline message instead of blocking manual entry.

import React, { useMemo, useState } from 'react';
import { StyleSheet } from 'react-native';
import {
  Contact,
  getPermissionsAsync,
  requestPermissionsAsync,
} from 'expo-contacts';
import Card from './Card';
import AppText from './AppText';
import Button from './Button';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';

export default function ContactPickButton({ onPickName }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [askExplain, setAskExplain] = useState(false);
  const [note, setNote] = useState('');

  const openPicker = async () => {
    try {
      const picked = await Contact.presentPicker();
      if (!picked) return;
      // Keep only the display name; never read or store numbers or emails.
      const display =
        (await picked.getFullName()) ||
        (await picked.getDetails(['fullName', 'givenName', 'familyName']))
          ?.fullName ||
        '';
      if (display.trim()) onPickName(display.trim());
    } catch {
      setNote(t('find.person.pickFailed'));
    }
  };

  const onTap = async () => {
    setNote('');
    const perm = await getPermissionsAsync();
    if (perm.status === 'granted') {
      await openPicker();
      return;
    }
    setAskExplain(true);
  };

  const onAllow = async () => {
    setAskExplain(false);
    const perm = await requestPermissionsAsync();
    if (perm.status === 'granted') await openPicker();
    else setNote(t('find.person.permissionDenied'));
  };

  return (
    <>
      <Button
        onPress={onTap}
        title={t('find.person.pickContacts')}
        variant="quiet"
      />
      {askExplain ? (
        <Card style={styles.explainCard}>
          <AppText bold size="caption">
            {t('find.person.permissionExplainTitle')}
          </AppText>
          <AppText size="caption" style={styles.sub}>
            {t('find.person.permissionExplainBody')}
          </AppText>
          <Button
            onPress={onAllow}
            title={t('find.person.permissionAllow')}
            variant="primary"
          />
          <Button
            onPress={() => {
              setAskExplain(false);
              setNote(t('find.person.permissionDenied'));
            }}
            title={t('find.person.permissionCancel')}
            variant="quiet"
          />
        </Card>
      ) : null}
      {note ? (
        <AppText size="caption" style={styles.note}>
          {note}
        </AppText>
      ) : null}
    </>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    sub: { marginTop: 4 },
    explainCard: { marginTop: 10, borderColor: colors.primary },
    note: { marginTop: 8, color: colors.muted },
  });
