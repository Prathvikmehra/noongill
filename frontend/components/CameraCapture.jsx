// This file renders the full-screen camera preview and large shutter button.
// It uses expo-camera CameraView, useColors, and Button with no audio recording.
// Rendered inside app/(tabs)/fix/photo.jsx after camera permission is granted.

import React, { useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { CameraView } from 'expo-camera';
import Button from './Button';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';

export default function CameraCapture({ onCapture, onBack }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const camRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const take = async () => {
    if (!camRef.current || busy) return;
    setBusy(true);
    setErr('');
    try {
      const pic = await camRef.current.takePictureAsync({ quality: 0.7 });
      if (pic && pic.uri) onCapture(pic.uri);
      else setErr(t('fix.caseDetails.photo.saveFailed'));
    } catch {
      setErr(t('fix.caseDetails.photo.saveFailed'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      <CameraView
        facing="back"
        onCameraReady={() => setReady(true)}
        ref={camRef}
        style={styles.camera}
      />
      <View style={styles.controls}>
        {err ? (
          <AppText size="caption" style={styles.err}>
            {err}
          </AppText>
        ) : null}
        <Button
          disabled={!ready || busy}
          onPress={take}
          title={t('fix.caseDetails.photo.shutterBtn')}
          variant="primary"
        />
        <Button onPress={onBack} title={t('common.back')} variant="quiet" />
      </View>
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    camera: { flex: 1 },
    controls: {
      padding: 16,
      backgroundColor: colors.surface,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    err: { color: colors.danger, marginBottom: 6, textAlign: 'center' },
  });
