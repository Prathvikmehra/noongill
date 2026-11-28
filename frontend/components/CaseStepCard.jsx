// This file renders the "Do this now" action card for the active step of a case.
// It uses Card, AppText, colors.js, and strings.js for clear step instructions.
// It is used by fix/case.jsx to highlight the user's immediate next action.

import React from 'react';
import { StyleSheet } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import colors from '../data/colors';
import { t } from '../data/strings';

export default function CaseStepCard({ active, upcoming, daysLeft, loading }) {
  return (
    <Card>
      <AppText bold size="caption" style={styles.doNow}>
        {t('fix.caseDetails.doThisNow')}
      </AppText>
      {loading ? (
        <AppText size="body" style={styles.activeHow}>
          {t('common.loading')}
        </AppText>
      ) : !active ? (
        <AppText size="body" style={styles.activeHow}>
          {t('fix.caseDetails.stepsNotLoaded')}
        </AppText>
      ) : (
        <>
          <AppText bold size="subtitle" style={styles.activeWho}>
            {active.who}
          </AppText>
          <AppText size="body" style={styles.activeHow}>
            {active.how}
          </AppText>
          <AppText size="caption" style={styles.hint}>
            {upcoming
              ? `${t('fix.caseDetails.nextStepIn')} ${daysLeft} ${t('fix.caseDetails.days')}: ${upcoming.who}`
              : t('fix.caseDetails.lastStep')}
          </AppText>
        </>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  doNow: { color: colors.action, textTransform: 'uppercase' },
  activeWho: { marginTop: 4 },
  activeHow: { marginTop: 6 },
  hint: { marginTop: 8, color: colors.muted, fontStyle: 'italic' },
});
