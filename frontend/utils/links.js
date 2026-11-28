// This file safely opens the phone dialer or web browser with fallback user alerts.
// Linking is a React Native API that asks Android to hand off tel: or https: links to system apps.
// It is used by UrgentBanner and DoNowCard to place helpline calls and open portals.

import { Alert, Linking } from 'react-native';
import { t } from '../data/strings';

export async function openPhone(number) {
  if (!number) return;
  try {
    await Linking.openURL(`tel:${number}`);
  } catch {
    Alert.alert(
      t('fix.caseDetails.dialFailedTitle'),
      `${t('fix.caseDetails.dialFailedBody')} ${number}`
    );
  }
}

export async function openWeb(url) {
  if (!url) return;
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert(
      t('fix.caseDetails.webFailedTitle'),
      `${t('fix.caseDetails.webFailedBody')} ${url}`
    );
  }
}
