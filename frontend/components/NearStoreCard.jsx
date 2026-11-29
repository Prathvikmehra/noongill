// This file handles opening a nearby Jan Aushadhi map search and the official website.
// It asks foreground location only on tap after explaining, never stores coordinates, and falls back calmly.
// It uses expo-location, openMaps/openWeb from links.js, showDate from dates.js, and strings.

import React, { useMemo, useState } from 'react';
import { StyleSheet } from 'react-native';
import * as Location from 'expo-location';
import Card from './Card';
import AppText from './AppText';
import Button from './Button';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';
import { openMaps, openWeb } from '../utils/links';
import { showDate } from '../utils/dates';

async function getPositionWithTimeout() {
  const last = await Location.getLastKnownPositionAsync();
  if (last?.coords) return last.coords;
  const current = await Promise.race([
    Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('timeout')), 8000)
    ),
  ]);
  return current?.coords || null;
}

export default function NearStoreCard({ contact }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [askLocation, setAskLocation] = useState(false);
  const [notice, setNotice] = useState('');
  const query = t('find.medicine.storeMapQuery');
  const verifiedLine = contact?.verifiedOn
    ? `${t('find.medicine.checkedOnPrefix')} ${showDate(contact.verifiedOn)}`
    : t('find.medicine.notCheckedWarning');

  const fallbackMaps = async () => {
    setNotice(t('find.medicine.locationFallback'));
    await openMaps(query);
  };

  const onContinue = async () => {
    setAskLocation(false);
    setNotice('');
    try {
      const perm = await Location.requestForegroundPermissionsAsync();
      if (perm.status !== 'granted') return await fallbackMaps();
      const coords = await getPositionWithTimeout();
      if (coords) await openMaps(query, coords.latitude, coords.longitude);
      else await fallbackMaps();
    } catch {
      await fallbackMaps();
    }
  };

  return (
    <Card>
      <Button
        onPress={() => setAskLocation(true)}
        title={t('find.medicine.findStoreButton')}
        variant="quiet"
      />
      {askLocation ? (
        <Card style={styles.explain}>
          <AppText bold size="caption">
            {t('find.medicine.locationExplainTitle')}
          </AppText>
          <AppText size="caption" style={styles.sub}>
            {t('find.medicine.locationExplainBody')}
          </AppText>
          <Button
            onPress={onContinue}
            title={t('find.medicine.locationContinue')}
            variant="primary"
          />
          <Button
            onPress={() => {
              setAskLocation(false);
              fallbackMaps();
            }}
            title={t('find.medicine.locationNotNow')}
            variant="quiet"
          />
        </Card>
      ) : null}
      {notice ? (
        <AppText size="caption" style={styles.notice}>
          {notice}
        </AppText>
      ) : null}
      {contact?.website ? (
        <Button
          onPress={() => openWeb(contact.website)}
          title={t('find.medicine.openWebsiteButton')}
          variant="quiet"
        />
      ) : null}
      <AppText size="caption" style={styles.muted}>
        {verifiedLine}
      </AppText>
    </Card>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    explain: { marginTop: 10, borderColor: colors.primary },
    sub: { marginTop: 4 },
    notice: { marginTop: 8, color: colors.muted },
    muted: { marginTop: 8, color: colors.muted },
  });
