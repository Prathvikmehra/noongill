// This file renders a labelled text input field for forms.
// It uses TextInput from react-native and AppText from AppText.jsx.
// It is used by case creation and tracker screens to collect user input.

import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import AppText from './AppText';
import colors from '../data/colors';

export default function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
}) {
  return (
    <View style={styles.container}>
      {label ? (
        <AppText bold size="body" style={styles.label}>
          {label}
        </AppText>
      ) : null}
      <TextInput
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        style={styles.input}
        value={value}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 8,
    color: colors.ink,
  },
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
});
