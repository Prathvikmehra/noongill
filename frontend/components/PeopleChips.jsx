// This file displays the horizontal row of household person chips and the + Add person button.
// All chips keep at least 48dp touch height and use colors from data/colors.js.
// Extracted from MoneyRadarScreen to keep screen files short and under 120 lines.

import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import AppText from './AppText';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';

export default function PeopleChips({
  people,
  selectedId,
  onSelect,
  onAddPress,
}) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.row}
    >
      {people.map((person) => (
        <TouchableOpacity
          accessibilityRole="tab"
          accessibilityState={{ selected: selectedId === person.id }}
          key={person.id}
          onPress={() => onSelect(person.id)}
          style={[styles.chip, selectedId === person.id && styles.selected]}
        >
          <AppText
            bold={selectedId === person.id}
            color={selectedId === person.id ? colors.surface : colors.ink}
            size="caption"
          >
            {person.name}
          </AppText>
        </TouchableOpacity>
      ))}
      <TouchableOpacity
        accessibilityRole="button"
        onPress={onAddPress}
        style={styles.addChip}
      >
        <AppText bold color={colors.primary} size="caption">
          {t('find.money.addPersonChip')}
        </AppText>
      </TouchableOpacity>
    </ScrollView>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    row: { marginBottom: 14 },
    chip: {
      minHeight: 48,
      paddingHorizontal: 16,
      borderRadius: 24,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      justifyContent: 'center',
      marginRight: 8,
    },
    selected: { backgroundColor: colors.primary, borderColor: colors.primary },
    addChip: {
      minHeight: 48,
      paddingHorizontal: 16,
      borderRadius: 24,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.primary,
      justifyContent: 'center',
    },
  });
