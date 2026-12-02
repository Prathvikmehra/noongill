// This file displays the phone call script and a Copy button for steps with a scriptId.
// It uses Card, AppText, CopyButton, useColors, strings.js, and buildScript from utils/scripts.js.
// It is used by fix/case.jsx right below the active step actions.

import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import Card from './Card';
import AppText from './AppText';
import CopyButton from './CopyButton';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';
import { buildScript } from '../utils/scripts';

export default function CallScript({ caseItem, step }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const lines = buildScript(caseItem, step);
  if (!lines || lines.length === 0) {
    return null;
  }

  return (
    <Card>
      <AppText
        accessibilityRole="header"
        bold
        size="subtitle"
        style={styles.title}
      >
        {t('fix.caseDetails.scriptTitle')}
      </AppText>
      {lines.map((line, idx) => (
        <AppText key={idx} size="body" style={styles.line}>
          {line}
        </AppText>
      ))}
      <CopyButton
        accessibilityLabel={`${t('common.copy')} ${t('fix.caseDetails.scriptTitle')}`}
        style={styles.copyBtn}
        testID="copy-script-btn"
        text={lines.join('\n')}
      />
    </Card>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    title: { marginBottom: 8, color: colors.primary },
    line: { marginTop: 6 },
    copyBtn: { marginTop: 12 },
  });
