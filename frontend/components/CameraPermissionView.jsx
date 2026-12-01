// This file renders the photo source chooser, camera permission explanation, and refusal cards.
// It uses Screen, Card, AppText, Button, useColors, and Linking.openSettings for calm recovery.
// Rendered inside app/(tabs)/fix/photo.jsx for the choose, explain, and denied steps.

import React, { useMemo } from 'react';
import { Linking, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from './Screen';
import Card from './Card';
import AppText from './AppText';
import Button from './Button';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';

export default function CameraPermissionView({
  step,
  error,
  saving,
  onTakePhoto,
  onContinue,
  onNotNow,
  onGallery,
}) {
  const colors = useColors();
  const styles = useMemo(
    () => StyleSheet.create({ err: { color: colors.danger, marginBottom: 8 } }),
    [colors]
  );

  if (step === 'explain') {
    return (
      <Screen>
        <Card>
          <AppText size="body">
            {t('fix.caseDetails.photo.explainCamera')}
          </AppText>
          <Button
            onPress={onContinue}
            title={t('fix.caseDetails.photo.continueBtn')}
            variant="primary"
          />
          <Button
            onPress={onNotNow}
            title={t('fix.caseDetails.photo.notNowBtn')}
            variant="quiet"
          />
        </Card>
      </Screen>
    );
  }
  if (step === 'denied') {
    return (
      <Screen>
        <Card>
          <AppText size="body">
            {t('fix.caseDetails.photo.deniedCamera')}
          </AppText>
          <Button
            onPress={onGallery}
            title={t('fix.caseDetails.photo.chooseGallery')}
            variant="primary"
          />
          <Button
            onPress={() => Linking.openSettings()}
            title={t('fix.caseDetails.photo.openSettings')}
            variant="quiet"
          />
          <Button
            onPress={() => router.back()}
            title={t('common.back')}
            variant="quiet"
          />
        </Card>
      </Screen>
    );
  }
  return (
    <Screen>
      <Card>
        {error ? (
          <AppText size="caption" style={styles.err}>
            {error}
          </AppText>
        ) : null}
        <Button
          disabled={saving}
          onPress={onTakePhoto}
          title={t('fix.caseDetails.photo.takePhoto')}
          variant="primary"
        />
        <Button
          disabled={saving}
          onPress={onGallery}
          title={t('fix.caseDetails.photo.chooseGallery')}
          variant="quiet"
        />
        <Button
          onPress={() => router.back()}
          title={t('common.back')}
          variant="quiet"
        />
      </Card>
    </Screen>
  );
}
