// This file lets the user add a household member by name (typed or picked via ContactPickButton).
// It asks for relationship with four large 48dp chips and disables Save person until a name exists.
// After saving, it returns to MoneyRadarScreen with the newly added personId selected.

import React, { useMemo, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Field from '../../../components/Field';
import Button from '../../../components/Button';
import ContactPickButton from '../../../components/ContactPickButton';
import { useColors } from '../../../utils/ThemeContext';
import { t } from '../../../data/strings';
import { usePeople } from '../../../utils/PeopleContext';

const RELATIONS = ['parent', 'spouse', 'passed', 'other'];

export default function AddPersonScreen() {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { addPerson } = usePeople();
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('parent');

  const relationLabels = {
    parent: t('find.person.relations.parent'),
    spouse: t('find.person.relations.spouse'),
    passed: t('find.person.relations.passed'),
    other: t('find.person.relations.other'),
  };

  const handleSave = () => {
    const newId = addPerson(name, relation);
    if (newId) {
      router.navigate({ pathname: '/find/money', params: { personId: newId } });
    }
  };

  return (
    <Screen>
      <Card>
        <AppText bold size="title">
          {t('find.person.title')}
        </AppText>
        <AppText size="body" style={styles.sub}>
          {t('find.person.subtitle')}
        </AppText>
      </Card>
      <Field
        label={t('find.person.nameLabel')}
        onChangeText={setName}
        placeholder={t('find.person.namePlaceholder')}
        value={name}
      />
      <ContactPickButton onPickName={setName} />
      <AppText bold size="caption" style={styles.label}>
        {t('find.person.relationTitle')}
      </AppText>
      <View style={styles.row}>
        {RELATIONS.map((key) => (
          <TouchableOpacity
            accessibilityRole="radio"
            accessibilityState={{ selected: relation === key }}
            key={key}
            onPress={() => setRelation(key)}
            style={[styles.chip, relation === key && styles.chipActive]}
          >
            <AppText size="caption">{relationLabels[key]}</AppText>
          </TouchableOpacity>
        ))}
      </View>
      <Button
        disabled={!name.trim()}
        onPress={handleSave}
        title={t('find.person.saveButton')}
        variant="primary"
      />
    </Screen>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    sub: { marginTop: 4 },
    label: { marginTop: 12, marginBottom: 8 },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
    chip: {
      minHeight: 48,
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      justifyContent: 'center',
    },
    chipActive: { backgroundColor: colors.border, borderColor: colors.primary },
  });
