// This file renders the active escalation step, action buttons (call/web/share/copy), and check status.
// Share is a React Native API that opens Android's native Share Sheet to send complaint drafts anywhere.
// It uses Card, AppText, DoNowActions, buildDraft, and showDate.

import React, { useMemo } from 'react';
import { Alert, Share, StyleSheet } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import DoNowActions from './DoNowActions';
import { useColors } from '../utils/ThemeContext';
import { useLocalize } from '../utils/useLocalize';
import { t } from '../data/strings';
import { showDate } from '../utils/dates';
import { buildDraft } from '../utils/draft';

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
  const localize = useLocalize();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const draftText = buildDraft(caseItem, active, contact?.name);
  const onShare = async () => {
    try {
      await Share.share({ message: draftText });
    } catch {
      Alert.alert(t('fix.caseDetails.shareDraftButton'), draftText);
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
          <AppText
            accessibilityRole="header"
            bold
            size="subtitle"
            style={styles.who}
          >
            {localize(active.who)}
          </AppText>
          <AppText size="body" style={styles.how}>
            {localize(active.how)}
          </AppText>
          <AppText size="caption" style={styles.hint}>
            {upcoming
              ? `${t('fix.caseDetails.nextStepIn')} ${daysLeft} ${t('fix.caseDetails.days')}: ${localize(upcoming.who)}`
              : t('fix.caseDetails.lastStep')}
          </AppText>
          <DoNowActions
            draftText={draftText}
            hasPhone={hasPhone}
            hasWeb={hasWeb}
            isRbi={isRbi}
            onShare={onShare}
            phoneNum={phoneNum}
            website={contact?.website}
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
