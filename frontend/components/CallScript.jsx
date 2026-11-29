// This file displays the plain-English phone call script for steps that have a scriptId.
// It uses Card, AppText, colors.js, strings.js, and buildScript from utils/scripts.js.
// It is used by fix/case.jsx right below the active step actions.

import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import Card from './Card';
import AppText from './AppText';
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
      <AppText bold size="subtitle" style={styles.title}>
        {t('fix.caseDetails.scriptTitle')}
      </AppText>
      {lines.map((line, idx) => (
        <AppText key={idx} size="body" style={styles.line}>
          {line}
        </AppText>
      ))}
    </Card>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    title: { marginBottom: 8, color: colors.primary },
    line: { marginTop: 6 },
  });
