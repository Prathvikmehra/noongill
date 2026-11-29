// This file verifies that data saved by every React Context survives an AsyncStorage remount.
// It awaits provider loading and unmount between renders so AsyncStorage settles cleanly.
// Run via "npm test" in frontend/ alongside screens.test.jsx and findScreens.test.jsx.

import React from 'react';
import { act, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Tree } from '../utils/testTree';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.setTimeout(60000);

async function mountReady(ref) {
  const view = await render(<Tree ctxRef={ref} />);
  await screen.findByTestId('providers-ready');
  return view;
}

beforeEach(async () => {
  await AsyncStorage.clear();
});

test('CasesContext persists cases across remount', async () => {
  const r1 = { current: null };
  const v1 = await mountReady(r1);
  await act(async () => {
    r1.current.cases.addCase({ issue: 'bank', company: 'SBI' });
  });
  await v1.unmount();
  const r2 = { current: null };
  await mountReady(r2);
  expect(r2.current.cases.cases[0].company).toBe('SBI');
});

test('PeopleContext persists added people across remount', async () => {
  const r1 = { current: null };
  const v1 = await mountReady(r1);
  await act(async () => {
    r1.current.people.addPerson('Maa', 'parent');
  });
  await v1.unmount();
  const r2 = { current: null };
  await mountReady(r2);
  expect(r2.current.people.people.some((p) => p.name === 'Maa')).toBe(true);
});

test('MoneyContext persists records across remount', async () => {
  const r1 = { current: null };
  const v1 = await mountReady(r1);
  await act(async () => {
    r1.current.money.setRecord('me', 'udgam', {
      status: 'found',
      amount: '5000',
      note: '',
    });
  });
  await v1.unmount();
  const r2 = { current: null };
  await mountReady(r2);
  expect(r2.current.money.getRecord('me', 'udgam').amount).toBe('5000');
});

test('MedicineContext persists medicines across remount', async () => {
  const r1 = { current: null };
  const v1 = await mountReady(r1);
  await act(async () => {
    r1.current.medicines.addMedicine({
      personId: 'me',
      name: 'Dolo',
      brandPrice: '30',
    });
  });
  await v1.unmount();
  const r2 = { current: null };
  await mountReady(r2);
  expect(r2.current.medicines.medicines[0].name).toBe('Dolo');
});
