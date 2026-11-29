// This file renders the full-screen add or edit form for a person's medicine record.
// KeyboardAvoidingView handles Android keyboard resize; MedicineFormFields renders all seven inputs.
// Route parameters personId and optional medicineId select add mode versus edit/delete mode.

import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Screen from '../../../components/Screen';
import Card from '../../../components/Card';
import AppText from '../../../components/AppText';
import Button from '../../../components/Button';
import MedicineFormFields from '../../../components/MedicineFormFields';
import { t } from '../../../data/strings';
import { useMedicines } from '../../../utils/MedicineContext';

const strParam = (v) => (typeof v === 'string' ? v : '');

export default function MedicineFormScreen() {
  const params = useLocalSearchParams();
  const personId = strParam(params.personId) || 'me';
  const medicineId = strParam(params.medicineId);
  const { medicines, addMedicine, updateMedicine, removeMedicine } =
    useMedicines();
  const existing = medicineId
    ? medicines.find((m) => m.id === medicineId)
    : null;

  const [form, setForm] = useState({
    name: existing?.name || '',
    brandPrice: existing?.brandPrice || '',
    genericPrice: existing?.genericPrice || '',
    strips: existing?.strips || '1',
    refillEvery: existing?.refillEvery || '30',
    lastRefill: existing?.lastRefill || '',
    note: existing?.note || '',
  });
  const set = (key) => (val) => setForm((prev) => ({ ...prev, [key]: val }));

  const onSave = () => {
    if (!form.name.trim()) return;
    if (existing)
      updateMedicine(existing.id, { ...form, name: form.name.trim() });
    else addMedicine({ ...form, personId });
    router.back();
  };

  const onDelete = () => {
    if (!existing) return;
    Alert.alert('', t('find.medicineForm.deleteConfirmText'), [
      { text: t('find.medicineForm.deleteCancel'), style: 'cancel' },
      {
        text: t('find.medicineForm.deleteConfirm'),
        style: 'destructive',
        onPress: () => {
          removeMedicine(existing.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <Screen>
        <Card>
          <AppText bold size="title">
            {existing
              ? t('find.medicineForm.editTitle')
              : t('find.medicineForm.addTitle')}
          </AppText>
        </Card>
        <MedicineFormFields form={form} set={set} />
        <Button
          disabled={!form.name.trim()}
          onPress={onSave}
          title={t('find.medicineForm.saveButton')}
          variant="primary"
        />
        <Button
          onPress={() => router.back()}
          title={t('find.medicineForm.cancelButton')}
          variant="quiet"
        />
        {existing ? (
          <Button
            onPress={onDelete}
            title={t('find.medicineForm.deleteButton')}
            variant="quiet"
          />
        ) : null}
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });
