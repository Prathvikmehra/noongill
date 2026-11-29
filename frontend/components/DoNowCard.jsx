// This file renders the active escalation step, action buttons (call/web/share), and contact check status.
// Share is a React Native API that opens Android's native Share Sheet to send complaint drafts anywhere.
// It uses Card, AppText, Button, Share, openPhone/openWeb, buildDraft, and showDate.

import React, { useMemo } from 'react';
import { Alert, Share, StyleSheet } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import Button from './Button';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';
import { showDate } from '../utils/dates';
import { buildDraft } from '../utils/draft';
import { openPhone, openWeb } from '../utils/links';

export default function DoNowCard({
  caseItem,
  active,
  upcoming,
  daysLeft,
  contact,
  rbiPhone,
  loading,
}) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const onShare = async () => {
    const message = buildDraft(caseItem, active, contact?.name);
    try {
      await Share.share({ message });
    } catch {
      Alert.alert(t('fix.caseDetails.shareDraftButton'), message);
    }
  };

  const isRbi = active && active.scriptId === 'rbi14448';
  const hasPhone = isRbi ? Boolean(rbiPhone) : Boolean(contact?.phone);
  const hasWeb = Boolean(contact?.website);
  const phoneNum = isRbi ? rbiPhone : contact?.phone;

  return (
    <Card>
      <AppText bold size="caption" style={styles.doNow}>
        {t('fix.caseDetails.doThisNow')}
      </AppText>
      {loading ? (
        <AppText size="body" style={styles.how}>
          {t('common.loading')}
        </AppText>
      ) : !active ? (
        <AppText size="body" style={styles.how}>
          {t('fix.caseDetails.stepsNotLoaded')}
        </AppText>
      ) : (
        <>
          <AppText bold size="subtitle" style={styles.who}>
            {active.who}
          </AppText>
          <AppText size="body" style={styles.how}>
            {active.how}
          </AppText>
          <AppText size="caption" style={styles.hint}>
            {upcoming
              ? `${t('fix.caseDetails.nextStepIn')} ${daysLeft} ${t('fix.caseDetails.days')}: ${upcoming.who}`
              : t('fix.caseDetails.lastStep')}
          </AppText>

          {isRbi && hasWeb ? (
            <Button
              onPress={() => openWeb(contact.website)}
              title={t('fix.caseDetails.openCmsRbiButton')}
              variant="primary"
            />
          ) : null}
          {hasPhone ? (
            <Button
              onPress={() => openPhone(phoneNum)}
              title={`${t('fix.caseDetails.callButtonPrefix')} ${phoneNum}`}
              variant={isRbi ? 'quiet' : 'primary'}
            />
          ) : null}
          {!isRbi && hasWeb ? (
            <Button
              onPress={() => openWeb(contact.website)}
              title={t('fix.caseDetails.websiteButton')}
              variant={hasPhone ? 'quiet' : 'primary'}
            />
          ) : null}
          <Button
            onPress={onShare}
            title={t('fix.caseDetails.shareDraftButton')}
            variant={!hasPhone && !hasWeb ? 'primary' : 'quiet'}
          />

          {contact ? (
            <AppText size="caption" style={styles.verified}>
              {contact.verifiedOn
                ? `${t('fix.caseDetails.contactVerifiedOn')} ${showDate(contact.verifiedOn)}`
                : t('fix.caseDetails.contactNotVerified')}
            </AppText>
          ) : null}
        </>
      )}
    </Card>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    doNow: { color: colors.action, textTransform: 'uppercase' },
    who: { marginTop: 4 },
    how: { marginTop: 6 },
    hint: {
      marginTop: 8,
      marginBottom: 4,
      color: colors.muted,
      fontStyle: 'italic',
    },
    verified: { marginTop: 10, color: colors.muted },
  });
