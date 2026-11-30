// This file tests dark theme styling across rendered screens and full data deletion.
// It verifies darkColors.background on FixHome, FindHome, SettingsScreen and deleteAllData().
// Run with "npm test" in frontend/ alongside the screen and context suites.

import React from 'react';
import { StyleSheet } from 'react-native';
import { act, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Tree } from '../utils/testTree';
import { darkColors } from '../data/colors';
import { deleteAllData } from '../utils/deleteAll';
import FixHome from '../app/(tabs)/fix/index';
import FindHome from '../app/(tabs)/find/index';
import SettingsScreen from '../app/settings';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: {
    push: jest.fn(),
    back: jest.fn(),
    replace: jest.fn(),
    navigate: jest.fn(),
    setParams: jest.fn(),
  },
  useLocalSearchParams: () => ({}),
}));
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
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  cancelAllScheduledNotificationsAsync: jest.fn(async () => {}),
}));
jest.mock('expo-local-authentication', () => ({
  hasHardwareAsync: jest.fn(async () => false),
  isEnrolledAsync: jest.fn(async () => false),
  authenticateAsync: jest.fn(async () => ({ success: false })),
}));
jest.setTimeout(60000);

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
});

test('Dark mode applies darkColors.background on three screens', async () => {
  await AsyncStorage.setItem('theme', JSON.stringify('dark'));
  for (const El of [FixHome, FindHome, SettingsScreen]) {
    const view = await render(
      <Tree>
        <El />
      </Tree>
    );
    await screen.findByTestId('providers-ready');
    const safe = screen.getByTestId('screen-root');
    expect(StyleSheet.flatten(safe.props.style).backgroundColor).toBe(
      darkColors.background
    );
    await view.unmount();
  }
});

test('deleteAllData clears storage except theme and language and resets contexts', async () => {
  const ref = { current: null };
  await AsyncStorage.setItem('theme', JSON.stringify('dark'));
  await AsyncStorage.setItem('language', JSON.stringify('hi'));
  await AsyncStorage.setItem(
    'content_contacts',
    JSON.stringify({ updatedOn: '2026-11-27' })
  );
  await render(<Tree ctxRef={ref} />);
  await screen.findByTestId('providers-ready');

  await act(async () => {
    ref.current.cases.addCase({ issue: 'refund', company: 'Shop' });
    const pid = ref.current.people.addPerson('Maa', 'parent');
    ref.current.money.setRecord(pid, 'udgam', {
      status: 'found',
      amount: '500',
      note: '',
    });
    ref.current.medicines.addMedicine({
      personId: pid,
      name: 'Dolo',
      brandPrice: '30',
    });
  });

  await act(async () => {
    const res = await deleteAllData([
      ref.current.cases.resetAll,
      ref.current.people.resetAll,
      ref.current.money.resetAll,
      ref.current.medicines.resetAll,
    ]);
    expect(res).toEqual({ ok: true });
  });

  expect((await AsyncStorage.getAllKeys()).sort()).toEqual([
    'language',
    'theme',
  ]);
  expect(ref.current.cases.cases).toEqual([]);
  expect(ref.current.people.people).toEqual([
    { id: 'me', name: 'Me', relation: 'me' },
  ]);
  expect(ref.current.money.records).toEqual({});
  expect(ref.current.medicines.medicines).toEqual([]);
});
