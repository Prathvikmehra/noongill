// This file renders the seven inputs of the Add/Edit medicine screen with helper text.
// It reuses Field and DateField with labels from data/strings/medicine.js.
// Extracted from medicine-form.jsx so every screen and component stays under 120 lines.

import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import AppText from './AppText';
import Field from './Field';
import DateField from './DateField';
import { useColors } from '../utils/ThemeContext';
import { t } from '../data/strings';

export default function MedicineFormFields({ form, set }) {
  const colors = useColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <>
      <Field
        label={t('find.medicineForm.nameLabel')}
        onChangeText={set('name')}
        placeholder={t('find.medicineForm.namePlaceholder')}
        value={form.name}
      />
      <Field
        keyboardType="numeric"
        label={t('find.medicineForm.brandPriceLabel')}
        onChangeText={set('brandPrice')}
        placeholder={t('find.medicineForm.brandPricePlaceholder')}
        value={form.brandPrice}
      />
      <Field
        keyboardType="numeric"
        label={t('find.medicineForm.genericPriceLabel')}
        onChangeText={set('genericPrice')}
        placeholder={t('find.medicineForm.genericPricePlaceholder')}
        value={form.genericPrice}
      />
      <AppText size="caption" style={styles.helper}>
        {t('find.medicineForm.genericPriceHelper')}
      </AppText>
      <Field
        keyboardType="numeric"
        label={t('find.medicineForm.stripsLabel')}
        onChangeText={set('strips')}
        value={form.strips}
      />
      <Field
        keyboardType="numeric"
        label={t('find.medicineForm.refillEveryLabel')}
        onChangeText={set('refillEvery')}
        value={form.refillEvery}
      />
      <DateField
        label={t('find.medicineForm.lastRefillLabel')}
        onChangeDate={set('lastRefill')}
        value={form.lastRefill}
      />
      <Field
        label={t('find.medicineForm.noteLabel')}
        onChangeText={set('note')}
        placeholder={t('find.medicineForm.notePlaceholder')}
        value={form.note}
      />
    </>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    helper: { color: colors.muted, marginTop: -8, marginBottom: 12 },
  });
