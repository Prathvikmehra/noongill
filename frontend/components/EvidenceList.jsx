// This file renders an interactive evidence checklist with photo counts and thumbnails.
// It uses Card, AppText, PhotoThumbnails, and Ionicons for accessible checkbox toggles.
// It is used by fix/case.jsx to track required supporting documents and attached photos.

import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from './Card';
import AppText from './AppText';
import PhotoThumbnails from './PhotoThumbnails';
import { useColors } from '../utils/ThemeContext';
import { evidenceKey } from '../utils/localize';
import { useLocalize } from '../utils/useLocalize';
import { t } from '../data/strings';

function countLabel(n) {
  if (n === 1) return t('fix.caseDetails.onePhoto');
  return t('fix.caseDetails.manyPhotos').replace('{n}', n);
}

export default function EvidenceList({
  evidenceList,
  evidenceMap,
  photos,
  caseId,
  loading,
  onToggle,
}) {
  const colors = useColors();
  const localize = useLocalize();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const list = Array.isArray(evidenceList) ? evidenceList : [];
  const allPhotos = Array.isArray(photos) ? photos : [];
  const readyCount = list.filter((e) => evidenceMap[evidenceKey(e)]).length;

  return (
    <Card>
      <View style={styles.header}>
        <AppText accessibilityRole="header" bold size="subtitle">
          {t('fix.caseDetails.evidenceTitle')}
        </AppText>
        {!loading && list.length > 0 ? (
          <AppText size="caption">
            {`${readyCount} ${t('fix.caseDetails.evidenceOf')} ${list.length} ${t('fix.caseDetails.evidenceReady')}`}
          </AppText>
        ) : null}
      </View>
      {loading ? (
        <AppText size="body" style={styles.info}>
          {t('common.loading')}
        </AppText>
      ) : list.length === 0 ? (
        <AppText size="body" style={styles.info}>
          {t('fix.caseDetails.noEvidence')}
        </AppText>
      ) : (
        list.map((e, idx) => {
          const key = evidenceKey(e);
          const itemPhotos = allPhotos.filter((p) => p.evidence === key);
          return (
            <View key={idx}>
              <TouchableOpacity
                accessibilityRole="checkbox"
                accessibilityState={{ checked: Boolean(evidenceMap[key]) }}
                onPress={() => onToggle(key)}
                style={styles.row}
              >
                <Ionicons
                  color={evidenceMap[key] ? colors.success : colors.muted}
                  name={
                    evidenceMap[key] ? 'checkbox-outline' : 'square-outline'
                  }
                  size={24}
                />
                <AppText size="body" style={styles.text}>
                  {localize(e)}
                </AppText>
                {itemPhotos.length > 0 ? (
                  <AppText size="caption" style={styles.count}>
                    {countLabel(itemPhotos.length)}
                  </AppText>
                ) : null}
              </TouchableOpacity>
              {caseId ? (
                <PhotoThumbnails
                  caseId={caseId}
                  evidenceKey={key}
                  photos={itemPhotos}
                />
              ) : null}
            </View>
          );
        })
      )}
    </Card>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    info: { color: colors.muted },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: 48,
      paddingVertical: 6,
    },
    text: { marginLeft: 10, flex: 1 },
    count: { marginLeft: 8, color: colors.primary },
  });
