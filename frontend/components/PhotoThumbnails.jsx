// This file renders evidence photo thumbnails and the Add photo button under one item.
// It uses TouchableOpacity, Image, Button, useColors, photoUri, and expo-router.
// Rendered inside EvidenceList.jsx so every touch target stays at least 48dp tall.

import React, { useMemo } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import Button from './Button';
import { useColors } from '../utils/ThemeContext';
import { photoUri } from '../utils/photos';
import { t } from '../data/strings';

export default function PhotoThumbnails({ photos, caseId, evidenceKey }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const list = Array.isArray(photos) ? photos : [];

  return (
    <View style={styles.wrap}>
      {list.length > 0 ? (
        <View style={styles.thumbs}>
          {list.map((p) => (
            <TouchableOpacity
              accessibilityLabel={t('fix.caseDetails.photo.thumbLabel')}
              accessibilityRole="button"
              key={p.id}
              onPress={() =>
                router.push({
                  pathname: '/fix/photo-view',
                  params: { caseId, photoId: p.id },
                })
              }
              style={styles.thumbBtn}
            >
              <Image source={{ uri: photoUri(p.file) }} style={styles.img} />
            </TouchableOpacity>
          ))}
        </View>
      ) : null}
      <Button
        onPress={() =>
          router.push({
            pathname: '/fix/photo',
            params: { caseId, evidenceKey },
          })
        }
        title={t('fix.caseDetails.addPhoto')}
        variant="quiet"
      />
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    wrap: { paddingLeft: 34, marginBottom: 8 },
    thumbs: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginBottom: 4,
    },
    thumbBtn: {
      minWidth: 48,
      minHeight: 48,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.border,
      overflow: 'hidden',
    },
    img: { width: 48, height: 48 },
  });
