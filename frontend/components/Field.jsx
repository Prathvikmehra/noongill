// This file renders a labelled text input field themed with active palette colours.
// Supports an optional rightElement (such as a 48dp Paste icon button) inline beside the input.
// Used by case creation, medicine form, and person entry screens.

import React, { useMemo } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';

const makeStyles = (colors) =>
  StyleSheet.create({
    container: { marginBottom: 16 },
    label: { marginBottom: 8, color: colors.ink },
    row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    input: {
      minHeight: 48,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 10,
      paddingHorizontal: 14,
      fontSize: 16,
      color: colors.ink,
    },
    flexInput: { flex: 1 },
  });

export default function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  rightElement,
}) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const box = (
    <TextInput
      keyboardType={keyboardType}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={colors.muted}
      style={[styles.input, rightElement && styles.flexInput]}
      value={value}
    />
  );

  return (
    <View style={styles.container}>
      {label ? (
        <AppText bold size="body" style={styles.label}>
          {label}
        </AppText>
      ) : null}
      {rightElement ? (
        <View style={styles.row}>
          {box}
          {rightElement}
        </View>
      ) : (
        box
      )}
    </View>
  );
}
