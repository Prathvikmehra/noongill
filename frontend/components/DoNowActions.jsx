// This file renders the Call, Website, Share, and Copy action buttons inside DoNowCard.
// Keeping these action rows separate keeps DoNowCard clean and well under 120 lines.
// Used by DoNowCard.jsx with Button, CopyButton, openPhone, openWeb, and strings.

import React from 'react';
import { StyleSheet, View } from 'react-native';
import Button from './Button';
import CopyButton from './CopyButton';
import { t } from '../data/strings';
import { openPhone, openWeb } from '../utils/links';

export default function DoNowActions({
  isRbi,
  hasWeb,
  hasPhone,
  phoneNum,
  website,
  draftText,
  onShare,
}) {
  return (
    <>
      {isRbi && hasWeb ? (
        <Button
          onPress={() => openWeb(website)}
          title={t('fix.caseDetails.openCmsRbiButton')}
          variant="primary"
        />
      ) : null}
      {hasPhone ? (
        <View style={styles.row}>
          <Button
            onPress={() => openPhone(phoneNum)}
            style={styles.grow}
            title={`${t('fix.caseDetails.callButtonPrefix')} ${phoneNum}`}
            variant={isRbi ? 'quiet' : 'primary'}
          />
          <CopyButton
            accessibilityLabel={`${t('common.copy')} ${phoneNum}`}
            testID="copy-phone-btn"
            text={phoneNum}
          />
        </View>
      ) : null}
      {!isRbi && hasWeb ? (
        <Button
          onPress={() => openWeb(website)}
          title={t('fix.caseDetails.websiteButton')}
          variant={hasPhone ? 'quiet' : 'primary'}
        />
      ) : null}
      <View style={styles.row}>
        <Button
          onPress={onShare}
          style={styles.grow}
          title={t('fix.caseDetails.shareDraftButton')}
          variant={!hasPhone && !hasWeb ? 'primary' : 'quiet'}
        />
        <CopyButton
          accessibilityLabel={`${t('common.copy')} ${t('fix.caseDetails.shareDraftButton')}`}
          testID="copy-draft-btn"
          text={draftText}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  grow: { flex: 1, marginTop: 0 },
});
