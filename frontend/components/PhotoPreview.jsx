// This file shows a captured photo preview with Use this photo and Retake actions.
// It uses Screen, Image, AppText, Button, and useColors for full-screen review.
// Rendered inside app/(tabs)/fix/photo.jsx right after CameraCapture takes a picture.

import React, { useMemo } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Button from './Button';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';

export default function PhotoPreview({ uri, saving, error, onUse, onRetake }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <Image resizeMode="contain" source={{ uri }} style={styles.image} />
      <View style={styles.bar}>
        {error ? (
          <AppText size="caption" style={styles.err}>
            {error}
          </AppText>
        ) : null}
        <Button
          disabled={saving}
          onPress={onUse}
          title={t('fix.caseDetails.photo.usePhotoBtn')}
          variant="primary"
        />
        <Button
          disabled={saving}
          onPress={onRetake}
          title={t('fix.caseDetails.photo.retakeBtn')}
          variant="quiet"
        />
      </View>
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    image: { flex: 1, margin: 16 },
    bar: {
      padding: 16,
      backgroundColor: colors.surface,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    err: { color: colors.danger, marginBottom: 6, textAlign: 'center' },
  });
