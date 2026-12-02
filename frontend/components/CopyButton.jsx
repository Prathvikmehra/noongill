// This file renders a quiet 48dp button that copies text to the clipboard cleanly.
// It shows "Copied" for two seconds and announces the state to screen readers.
// Uses expo-clipboard, AccessibilityInfo, useColors, and strings; cleans timers on unmount.

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, StyleSheet, TouchableOpacity } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import AppText from './AppText';
import { t } from '../data/strings';
import { useColors } from '../utils/ThemeContext';

const makeStyles = (colors) =>
  StyleSheet.create({
    button: {
      minHeight: 48,
      borderRadius: 12,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 12,
      paddingHorizontal: 14,
    },
    copied: { borderColor: colors.success },
  });

export default function CopyButton({
  text,
  label,
  accessibilityLabel,
  style,
  testID,
}) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const onPress = async () => {
    const clean = typeof text === 'string' ? text : '';
    if (!clean) return;
    await Clipboard.setStringAsync(clean);
    const copiedLabel = t('common.copied');
    setCopied(true);
    AccessibilityInfo.announceForAccessibility(copiedLabel);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <TouchableOpacity
      accessibilityLabel={accessibilityLabel || label || t('common.copy')}
      accessibilityLiveRegion="polite"
      accessibilityRole="button"
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.button, copied && styles.copied, style]}
      testID={testID}
    >
      <AppText
        accessibilityLiveRegion="polite"
        bold
        color={copied ? colors.success : colors.primary}
        size="body"
      >
        {copied ? t('common.copied') : label || t('common.copy')}
      </AppText>
    </TouchableOpacity>
  );
}
