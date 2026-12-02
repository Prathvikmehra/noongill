// This file tests D2 (corrupt AsyncStorage handling across all owned keys) and D6 (save failure state).
// Ensures bad shapes keep one replaceable _unreadable copy, DebugInfoCard lists them, wipe clears them,
// and lastSaveFailed updates FixHome calmly on write error and subsequent recovery.

import React from 'react';
import { act, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Tree } from '../utils/testTree';
import { t } from '../data/strings';
import { loadData, saveData } from '../utils/storage';
import { deleteAllData } from '../utils/deleteAll';
import FixHome from '../app/(tabs)/fix/index';
import SettingsScreen from '../app/settings';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: { push: jest.fn() },
  useLocalSearchParams: () => ({}),
}));
jest.mock('expo-contacts', () => ({}));
jest.mock('expo-location', () => ({}));
jest.mock('expo-clipboard', () => ({}));
jest.mock('expo-file-system', () => ({
  Paths: { document: 'file:///doc' },
  Directory: jest.fn(() => ({ exists: false })),
}));
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  cancelAllScheduledNotificationsAsync: jest.fn(async () => {}),
}));
jest.mock('expo-local-authentication', () => ({
  hasHardwareAsync: jest.fn(async () => false),
}));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.setTimeout(60000);

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
});

const CASES = [
  ['cases', ['{bad', '{"w":1}', 'null', '[null, 5]']],
  ['people', ['{bad', '{}', 'null', '[null, 5]']],
  ['medicines', ['{bad', '{"w":1}', 'null', '[null, 5]']],
  ['money', ['{bad', '[]', 'null']],
  ['theme', ['{bad', '[]', 'null', '["bad"]']],
  ['language', ['{bad', '{}', 'null', '[1]']],
  ['reminders', ['{bad', '[]', 'null', '[null,1]']],
  ['lock', ['{bad', '[]', 'null', '[null,1]']],
  ['content_contacts', ['{bad', '[]', 'null', '{"items":[null,1]}']],
];

test('D2: corrupt keys keep one replaceable _unreadable copy, show Fix notice & Debug keys, and wipe removes them', async () => {
  const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
  for (const [key, badList] of CASES) {
    for (const bad of badList) {
      await AsyncStorage.setItem(key, bad);
      await loadData(key, null, { raw: key === 'reminders' || key === 'lock' });
      expect(await AsyncStorage.getItem(`${key}_unreadable`)).toBe(bad);
    }
  }
  await AsyncStorage.setItem('cases', '[null, 1]');
  const v1 = await render(
    <Tree>
      <FixHome />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  await screen.findByText(t('fix.unreadableNotice'));
  await v1.unmount();

  const v2 = await render(
    <Tree>
      <SettingsScreen />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  const dbg = screen.getByTestId('debug-info-text').props.children;
  expect(dbg).toContain('cases_unreadable');
  expect(dbg).toContain('lock_unreadable');
  await v2.unmount();

  expect(await deleteAllData([])).toEqual({ ok: true });
  expect(
    (await AsyncStorage.getAllKeys()).some((k) => k.endsWith('_unreadable'))
  ).toBe(false);
  warnSpy.mockRestore();
});

test('D6: failed save shows FixHome calm error banner and clears after next successful save', async () => {
  const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
  await render(
    <Tree>
      <FixHome />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  const spy = jest
    .spyOn(AsyncStorage, 'setItem')
    .mockRejectedValueOnce(new Error('Disk full'));
  let okRes;
  await act(async () => {
    okRes = await saveData('cases', [{ id: '1' }]);
  });
  expect(okRes).toEqual({ ok: false });
  expect(screen.getByText(t('fix.saveFailedNotice'))).toBeTruthy();
  spy.mockRestore();
  await act(async () => {
    okRes = await saveData('cases', [{ id: '1' }]);
  });
  expect(okRes).toEqual({ ok: true });
  expect(screen.queryByText(t('fix.saveFailedNotice'))).toBeNull();
  warnSpy.mockRestore();
});
