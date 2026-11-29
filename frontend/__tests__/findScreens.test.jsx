// This file tests Find home, Money radar, Place, Medicine, and MedicineForm screens.
// It verifies passed-relative sympathy guidance, status saving, and medicine calculation flows.
// Run with "npm test" in frontend/ alongside screens.test.jsx and contexts.test.jsx.

import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { Tree } from '../utils/testTree';
import { t } from '../data/strings';
import FindHome from '../app/(tabs)/find/index';
import MoneyRadar from '../app/(tabs)/find/money';
import PlaceScreen from '../app/(tabs)/find/place';
import MedicineScreen from '../app/(tabs)/find/medicine';
import MedicineForm from '../app/(tabs)/find/medicine-form';

const mockParams = {};
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => {
  const routerApi = {
    push: jest.fn(),
    back: jest.fn(),
    replace: jest.fn(),
    navigate: jest.fn(),
    setParams: jest.fn(),
  };
  return { router: routerApi, useLocalSearchParams: () => mockParams };
});
jest.mock('expo-contacts', () => ({
  Contact: { presentPicker: jest.fn() },
  getPermissionsAsync: jest.fn(),
  requestPermissionsAsync: jest.fn(),
}));
jest.mock('expo-location', () => ({
  requestForegroundPermissionsAsync: jest.fn(),
  getLastKnownPositionAsync: jest.fn(),
  getCurrentPositionAsync: jest.fn(),
  Accuracy: { Balanced: 3 },
}));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.setTimeout(60000);

const setP = (o) => {
  Object.keys(mockParams).forEach((k) => delete mockParams[k]);
  Object.assign(mockParams, o);
};
const mount = async (el, r) => {
  await render(<Tree ctxRef={r}>{el}</Tree>);
  await screen.findByTestId('providers-ready');
};
const tap = (txt) => fireEvent.press(screen.getByText(txt));
const type = (ph, txt) =>
  fireEvent.changeText(screen.getByPlaceholderText(ph), txt);

beforeEach(async () => {
  jest.clearAllMocks();
  setP({});
  await AsyncStorage.clear();
});

test('Find home, Money radar passed sympathy card, and Place save work', async () => {
  const r = { current: null };
  await mount(<FindHome />, r);
  expect(screen.getByText(t('find.radarCardTitle'))).toBeTruthy();
  let pid;
  await act(async () => {
    pid = r.current.people.addPerson('Dada', 'passed');
  });
  setP({ personId: pid, placeId: 'udgam' });
  await mount(<MoneyRadar />, r);
  expect(screen.getByText(t('find.money.passedSympathy'))).toBeTruthy();
  expect(screen.getByText(t('find.money.passedNote'))).toBeTruthy();
  await mount(<PlaceScreen />, r);
  expect(screen.getByText(t('find.money.passedSympathy'))).toBeTruthy();
  await tap(t('find.money.statuses.found'));
  await type(t('find.place.amountPlaceholder'), '15000');
  await tap(t('find.place.saveButton'));
  expect(r.current.money.getRecord(pid, 'udgam').amount).toBe('15000');
});

test('Medicine screen, form add, and summary saving', async () => {
  const r = { current: null };
  setP({ personId: 'me' });
  await mount(<MedicineScreen />, r);
  expect(screen.getByText(t('find.medicine.safetyNotice'))).toBeTruthy();
  await tap(t('find.medicine.addButton'));
  expect(router.push).toHaveBeenCalledWith({
    pathname: '/find/medicine-form',
    params: { personId: 'me' },
  });
  await mount(<MedicineForm />, r);
  await type(t('find.medicineForm.namePlaceholder'), 'Metformin');
  await type(t('find.medicineForm.brandPricePlaceholder'), '120');
  await type(t('find.medicineForm.genericPricePlaceholder'), '25');
  await tap(t('find.medicineForm.saveButton'));
  expect(router.back).toHaveBeenCalled();
  await mount(<MedicineScreen />, r);
  expect(
    screen.getByText(
      `${t('find.medicine.couldSavePrefix')} ₹95 ${t('find.medicine.perMonthSuffix')}`
    )
  ).toBeTruthy();
});
