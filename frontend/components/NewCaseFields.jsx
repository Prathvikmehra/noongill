// This file renders the detail inputs for the New Case form (company, amount, ref, date, note).
// Labels adapt to the selected issue suffix using strings from fix.newCase.labels.
// Extracting these fields keeps the New Case screen short and under 120 lines.

import React from 'react';
import Field from './Field';
import DateField from './DateField';
import { t } from '../data/strings';

export default function NewCaseFields({ form, set, suffix }) {
  return (
    <>
      <Field
        label={t(`fix.newCase.labels.company${suffix}`)}
        onChangeText={set('company')}
        value={form.company}
      />
      <Field
        keyboardType="numeric"
        label={t('fix.newCase.labels.amount')}
        onChangeText={set('amount')}
        value={form.amount}
      />
      <Field
        label={t(`fix.newCase.labels.ref${suffix}`)}
        onChangeText={set('reference')}
        value={form.reference}
      />
      <DateField onChangeDate={set('incidentDate')} value={form.incidentDate} />
      <Field
        label={t('fix.newCase.labels.note')}
        onChangeText={set('note')}
        value={form.note}
      />
    </>
  );
}
