// This file shows verification sources and check dates for every helpline and website.
// It reads useContent('contacts'), useColors(), showDate(), and openWeb() with manual fallback.
// Opened from Settings so users can see which contacts were checked against official sites.

import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '../components/Screen';
import Card from '../components/Card';
import AppText from '../components/AppText';
import Button from '../components/Button';
import { useColors } from '../utils/ThemeContext';
import useContent from '../utils/useContent';
import { showDate } from '../utils/dates';
import { openWeb } from '../utils/links';
import { t } from '../data/strings';

function isChecked(c) {
  return (
    Boolean(c && c.verifiedOn) &&
    typeof c.verifiedAgainst === 'string' &&
    c.verifiedAgainst.startsWith('https://')
  );
}

export default function SourcesScreen() {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { items: contacts, loading } = useContent('contacts');
  const list = Array.isArray(contacts) ? contacts : [];
  const checked = list.filter(isChecked).length;
  const unchecked = list.length - checked;
  const summary = t('settings.sourcesSummary')
    .replace('{n}', checked)
    .replace('{m}', list.length);
  const uncheckedLine = t('settings.sourcesUnchecked').replace(
    '{n}',
    unchecked
  );

  return (
    <Screen>
      <Card>
        <AppText size="body">{t('settings.sourcesIntro')}</AppText>
        <AppText bold size="subtitle" style={styles.summary}>
          {loading ? t('common.loading') : summary}
        </AppText>
        {!loading ? (
          <AppText size="caption" style={styles.muted}>
            {uncheckedLine}
          </AppText>
        ) : null}
      </Card>
      {list.map((c) => {
        const ok = isChecked(c);
        return (
          <Card key={c.id}>
            <AppText accessibilityRole="header" bold size="subtitle">
              {c.name}
            </AppText>
            {c.phone ? (
              <AppText size="body" style={styles.row}>
                {`${t('settings.sourcesPhone')}: ${c.phone}`}
              </AppText>
            ) : null}
            {c.website ? (
              <AppText size="caption" style={styles.row}>
                {`${t('settings.sourcesWebsite')}: ${c.website}`}
              </AppText>
            ) : null}
            <AppText size="caption" style={ok ? styles.ok : styles.muted}>
              {ok
                ? `${t('settings.sourcesCheckedOn')} ${showDate(c.verifiedOn)}`
                : t('settings.sourcesNotChecked')}
            </AppText>
            {ok ? (
              <Button
                onPress={() => openWeb(c.verifiedAgainst)}
                title={t('settings.sourcesOpenBtn')}
                variant="quiet"
              />
            ) : null}
          </Card>
        );
      })}
      <Button
        onPress={() => router.back()}
        title={t('common.back')}
        variant="quiet"
      />
    </Screen>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    summary: { marginTop: 10 },
    row: { marginTop: 4 },
    ok: { marginTop: 8, color: colors.success },
    muted: { marginTop: 8, color: colors.muted },
  });
