// This file displays the official guide sections and website link for one unclaimed-money place.
// It uses Card, AppText, Button, openWeb from links.js, and showDate from dates.js.
// It is used on PlaceScreen to show covers, keepReady, howToSearch, howToClaim, and verification.

import React from 'react';
import { StyleSheet } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import Button from './Button';
import colors from '../data/colors';
import { t } from '../data/strings';
import { openWeb } from '../utils/links';
import { showDate } from '../utils/dates';

function BulletSection({ title, items }) {
  if (!Array.isArray(items) || items.length === 0) return null;
  return (
    <Card>
      <AppText bold size="subtitle">
        {title}
      </AppText>
      {items.map((line, index) => (
        <AppText key={index} size="body" style={styles.bullet}>
          {`- ${line}`}
        </AppText>
      ))}
    </Card>
  );
}

export default function PlaceGuideCard({ place, contact }) {
  const verifiedText =
    contact && contact.verifiedOn
      ? `${t('find.place.checkedOnPrefix')} ${showDate(contact.verifiedOn)}`
      : t('find.place.notCheckedWarning');

  return (
    <>
      <Card>
        <AppText bold size="title">
          {place.name}
        </AppText>
        <AppText bold size="caption" style={styles.sectionTitle}>
          {t('find.place.coversTitle')}
        </AppText>
        <AppText size="body" style={styles.body}>
          {place.covers}
        </AppText>
        {contact && contact.website ? (
          <Button
            onPress={() => openWeb(contact.website)}
            title={t('find.place.openOfficialSite')}
            variant="quiet"
          />
        ) : null}
        <AppText size="caption" style={styles.mutedLine}>
          {verifiedText}
        </AppText>
      </Card>
      <BulletSection
        items={place.keepReady}
        title={t('find.place.keepReadyTitle')}
      />
      <BulletSection
        items={place.howToSearch}
        title={t('find.place.howToSearchTitle')}
      />
      <BulletSection
        items={place.howToClaim}
        title={t('find.place.howToClaimTitle')}
      />
    </>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { marginTop: 10, color: colors.muted },
  body: { marginTop: 4, marginBottom: 6 },
  bullet: { marginTop: 6 },
  mutedLine: { marginTop: 8, color: colors.muted },
});
