// This file displays one saved evidence photo full-screen with Delete and Back buttons.
// Deleting asks via Alert, removes the file via removePhoto(), and updates the case record.
// Accessed by tapping any thumbnail under an item in EvidenceList on fix/case.jsx.

import React, { useMemo, useState } from 'react';
import { Alert, Image, StyleSheet, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import { useColors } from '../../../utils/ThemeContext';
import { useCases } from '../../../utils/CasesContext';
import { photoUri, removePhoto } from '../../../utils/photos';
import { showDate } from '../../../utils/dates';
import { t } from '../../../data/strings';

const strParam = (v) => (typeof v === 'string' ? v : '');

export default function PhotoViewScreen() {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const params = useLocalSearchParams();
  const caseId = strParam(params.caseId);
  const photoId = strParam(params.photoId);
  const { cases, updateCase } = useCases();
  const caseItem = (cases || []).find((c) => c.id === caseId);
  const photo = (caseItem?.photos || []).find((p) => p.id === photoId);
  const [error, setError] = useState('');

  if (!caseItem || !photo) {
    return (
      <Screen>
        <Card>
          <AppText size="body">{t('fix.caseDetails.photo.notFound')}</AppText>
        </Card>
        <Button
          onPress={() => router.back()}
          title={t('common.back')}
          variant="quiet"
        />
      </Screen>
    );
  }

  const onDelete = () =>
    Alert.alert('', t('fix.caseDetails.photo.deleteConfirm'), [
      { text: t('fix.caseDetails.photo.deleteCancel'), style: 'cancel' },
      {
        text: t('fix.caseDetails.photo.deleteConfirmBtn'),
        style: 'destructive',
        onPress: async () => {
          setError('');
          const res = await removePhoto(photo);
          if (!res.ok) {
            setError(t('fix.caseDetails.photo.deleteFailed'));
            return;
          }
          const next = (caseItem.photos || []).filter((p) => p.id !== photo.id);
          updateCase(caseItem.id, { photos: next });
          router.back();
        },
      },
    ]);

  return (
    <View style={styles.container}>
      <Image
        resizeMode="contain"
        source={{ uri: photoUri(photo.file) }}
        style={styles.image}
      />
      <View style={styles.bar}>
        {photo.addedOn ? (
          <AppText size="caption" style={styles.date}>
            {`${t('fix.caseDetails.photo.addedOn')} ${showDate(photo.addedOn)}`}
          </AppText>
        ) : null}
        {error ? (
          <AppText size="caption" style={styles.err}>
            {error}
          </AppText>
        ) : null}
        <Button
          onPress={onDelete}
          title={t('fix.caseDetails.photo.deleteBtn')}
          variant="quiet"
        />
        <Button
          onPress={() => router.back()}
          title={t('common.back')}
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
    date: { color: colors.muted, textAlign: 'center', marginBottom: 4 },
    err: { color: colors.danger, textAlign: 'center', marginBottom: 4 },
  });
