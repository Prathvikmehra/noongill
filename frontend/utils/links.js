// This file safely opens phone dialer, web browser, or map app links with user alerts.
// Linking is a React Native API that asks Android to hand off tel:, https:, or geo: links.
// It is used by UrgentBanner, DoNowCard, PlaceGuideCard, and NearStoreCard.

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

// Opens Android maps with optional approximate coordinates, or 0,0 when location is unavailable.
export async function openMaps(query, lat, lng) {
  const q = encodeURIComponent(query || '');
  const hasCoords =
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    !Number.isNaN(lat) &&
    !Number.isNaN(lng);
  const url = hasCoords ? `geo:${lat},${lng}?q=${q}` : `geo:0,0?q=${q}`;
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert(
      t('find.medicine.mapsFailedTitle'),
      t('find.medicine.mapsFailedBody')
    );
  }
}
