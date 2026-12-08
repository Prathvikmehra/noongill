// This component wraps one text-layout lab experiment in a bordered box with live metrics.
// It uses View, Text, StyleSheet, and useColors without any hardcoded English UI copy.
// Used only by app/textlab.jsx so all 13 layout variants share one clean visual frame.

import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useColors } from '../utils/ThemeContext';

const makeStyles = (colors) =>
  StyleSheet.create({
    box: {
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      borderRadius: 10,
      padding: 10,
      marginTop: 10,
    },
    caption: { fontSize: 13, fontWeight: '700', color: colors.primary },
    sample: { marginTop: 6 },
    measure: { marginTop: 6, fontSize: 12, color: colors.muted },
  });

export default function TextLabBox({ caption, measureText, children }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <View style={styles.box}>
      <Text style={styles.caption}>{caption}</Text>
      <View style={styles.sample}>{children}</View>
      <Text style={styles.measure}>{measureText}</Text>
    </View>
  );
}
