// This file renders the About and support card with safe counts-only debug info and Copy button.
// It shows version, content status, settings toggles, record counts (never names/amounts), and logs.
// Rendered on SettingsScreen so users can share diagnostics without leaking private data.

import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import Constants from 'expo-constants';
import { router } from 'expo-router';
import Button from './Button';
import Card from './Card';
import AppText from './AppText';
import CopyButton from './CopyButton';
import { t } from '../data/strings';
import { useColors, useTheme } from '../utils/ThemeContext';
import { useLanguage } from '../utils/LanguageContext';
import { useReminders } from '../utils/RemindersContext';
import { useLock } from '../utils/LockContext';
import { useCases } from '../utils/CasesContext';
import { usePeople } from '../utils/PeopleContext';
import { useMedicines } from '../utils/MedicineContext';
import { useMoney } from '../utils/MoneyContext';
import { useStorageStatus } from '../utils/StorageStatusContext';
import { getLogs } from '../utils/log';
import useNetwork from '../utils/useNetwork';

export default function DebugInfoCard({ version, updatedOn, sourceLabel }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { online } = useNetwork();
  const { mode } = useTheme();
  const { language } = useLanguage();
  const { enabled: remOn } = useReminders();
  const { enabled: lockOn } = useLock();
  const { cases } = useCases();
  const { people } = usePeople();
  const { medicines } = useMedicines();
  const { records } = useMoney();
  const { unreadableKeys } = useStorageStatus();

  const moneyCount = Object.values(records || {}).reduce(
    (sum, byPlace) => sum + Object.keys(byPlace || {}).length,
    0
  );
  const netLabel =
    online === true
      ? t('settings.networkOnline')
      : online === false
        ? t('settings.networkOffline')
        : t('settings.networkUnknown');
  const logs = getLogs();
  const appVer = Constants.expoConfig?.version || '1.0.0';
  const lines = [
    `${t('settings.debugVersion')}: ${appVer}`,
    `${t('settings.debugContent')}: v${version ?? '?'} | ${updatedOn || t('common.notLoadedYet')} (${sourceLabel || '-'})`,
    `${t('settings.debugNetwork')}: ${netLabel}`,
    `${t('settings.debugLanguage')}: ${language} | ${t('settings.debugTheme')}: ${mode}`,
    `${t('settings.debugReminders')}: ${remOn ? t('settings.remindersOn') : t('settings.remindersOff')} | ${t('settings.debugLock')}: ${lockOn ? t('settings.lockOn') : t('settings.lockOff')}`,
    `${t('settings.debugCounts')}: ${cases.length} ${t('settings.debugCases')}, ${people.length} ${t('settings.debugPeople')}, ${medicines.length} ${t('settings.debugMedicines')}, ${moneyCount} ${t('settings.debugMoney')}`,
    `${t('settings.debugUnreadable')}: ${unreadableKeys.length ? unreadableKeys.join(', ') : t('settings.debugNoLogs')}`,
    `${t('settings.debugLogs')}: ${logs.length ? logs.join(' | ') : t('settings.debugNoLogs')}`,
  ];
  const debugText = lines.join('\n');

  return (
    <Card>
      <AppText accessibilityRole="header" bold size="subtitle">
        {t('settings.aboutAndSupportTitle')}
      </AppText>
      <AppText size="body" style={styles.bodyText}>
        {t('settings.aboutBody')}
      </AppText>
      <AppText size="caption" style={styles.debugText} testID="debug-info-text">
        {debugText}
      </AppText>
      <CopyButton
        label={t('settings.copyDebugButton')}
        style={styles.copyBtn}
        testID="copy-debug-btn"
        text={debugText}
      />
      <Button
        onPress={() => router.push('/textlab')}
        title={t('settings.textLabButton')}
        variant="quiet"
      />
    </Card>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    bodyText: { marginTop: 6 },
    debugText: { marginTop: 10, color: colors.muted },
    copyBtn: { marginTop: 10 },
  });
