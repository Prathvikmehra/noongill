// This file displays the list of in-progress and resolved cases using FlatList for fast scrolling.
// FlatList renders only items near the viewport instead of building every card up front.
// It uses SafeAreaView, FlatList, MyCasesHeader, CaseCard, useCases, and useContent.

import React, { useMemo } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import CaseCard from '../../../components/CaseCard';
import MyCasesHeader from '../../../components/MyCasesHeader';
import { t } from '../../../data/strings';
import { useColors } from '../../../utils/ThemeContext';
import { useCases } from '../../../utils/CasesContext';
import useContent from '../../../utils/useContent';

const makeStyles = (colors) =>
  StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    content: { padding: 16, paddingBottom: 32 },
    sectionTitle: { marginTop: 12, marginBottom: 8 },
  });

export default function MyCasesScreen() {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { cases, loaded } = useCases();
  const { items: ladders, loading: laddersLoading } = useContent('ladders');

  const rows = useMemo(() => {
    const open = (cases || []).filter((c) => !c.resolvedOn);
    const done = (cases || []).filter((c) => Boolean(c.resolvedOn));
    if (!loaded || (cases || []).length === 0) return [];
    const out = [
      {
        id: 'h-open',
        type: 'header',
        text: `${t('fix.myCases.inProgress')} (${open.length})`,
      },
      ...open.map((item) => ({ id: item.id, type: 'case', item })),
    ];
    if (done.length > 0) {
      out.push({
        id: 'h-done',
        type: 'header',
        text: `${t('fix.myCases.resolved')} (${done.length})`,
      });
      done.forEach((item) => out.push({ id: item.id, type: 'case', item }));
    }
    return out;
  }, [cases, loaded]);

  const ladderByIssue = useMemo(
    () => Object.fromEntries((ladders || []).map((l) => [l.issue, l])),
    [ladders]
  );

  const renderItem = ({ item: row }) => {
    if (row.type === 'header') {
      return (
        <AppText
          accessibilityRole="header"
          bold
          size="subtitle"
          style={styles.sectionTitle}
        >
          {row.text}
        </AppText>
      );
    }
    return (
      <CaseCard
        item={row.item}
        ladder={ladderByIssue[row.item.issue]}
        laddersLoading={laddersLoading}
        onPress={() =>
          router.push({ pathname: '/fix/case', params: { id: row.item.id } })
        }
      />
    );
  };

  return (
    <SafeAreaView
      edges={['left', 'right', 'bottom']}
      style={styles.safeArea}
      testID="screen-root"
    >
      <FlatList
        contentContainerStyle={styles.content}
        data={rows}
        initialNumToRender={10}
        keyExtractor={(row) => row.id}
        ListFooterComponent={
          <Button
            onPress={() => router.back()}
            title={t('common.back')}
            variant="quiet"
          />
        }
        ListHeaderComponent={
          <MyCasesHeader count={cases.length} loaded={loaded} />
        }
        maxToRenderPerBatch={10}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        windowSize={5}
      />
    </SafeAreaView>
  );
}
