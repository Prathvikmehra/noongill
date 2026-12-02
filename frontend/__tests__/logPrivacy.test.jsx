// This file tests D9 log privacy across a full NORMAL dataset lifecycle flow.
// Spies on console.warn, console.error, and getLogs() to prove no private strings ever leak into logs.
// Exercises create case, resolve, add photo, add medicine, language switch, lock/unlock, and deleteAll.

import React from 'react';
import { Alert } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Tree } from '../utils/testTree';
import { clearLogs, getLogs } from '../utils/log';
import { deleteAllData } from '../utils/deleteAll';
import { addPhoto } from '../utils/photos';
import { saveData } from '../utils/storage';
import { NORMAL, seedDataset } from './fixtures';
import LockGate from '../components/LockGate';
import CaseScreen from '../app/(tabs)/fix/case';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn() },
  useLocalSearchParams: () => ({ id: 'n-c1' }),
}));
jest.mock('expo-contacts', () => ({}));
jest.mock('expo-location', () => ({}));
jest.mock('expo-clipboard', () => ({ setStringAsync: async () => {} }));
jest.mock('expo-file-system', () => ({
  Paths: { document: 'file:///doc' },
  Directory: jest.fn(() => ({ exists: false, create: jest.fn() })),
  File: jest.fn(() => ({ uri: 'file:///doc/p', copy: async () => {} })),
}));
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  cancelAllScheduledNotificationsAsync: async () => {},
}));
jest.mock('expo-local-authentication', () => ({
  hasHardwareAsync: async () => true,
  isEnrolledAsync: async () => true,
  authenticateAsync: async () => ({ success: true }),
}));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.setTimeout(60000);

const SECRETS = [
  NORMAL.cases[0].company,
  NORMAL.cases[1].note,
  NORMAL.people[1].name,
  NORMAL.medicines[0].name,
  NORMAL.money.me.udgam.note,
  NORMAL.cases[0].reference,
];

test('D9: full NORMAL lifecycle plus save error leaks zero private text', async () => {
  clearLogs();
  const spies = ['warn', 'error'].map((m) =>
    jest.spyOn(console, m).mockImplementation(() => {})
  );
  jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  await seedDataset(AsyncStorage, NORMAL, 'en');
  const r = { current: null };
  await render(
    <Tree ctxRef={r}>
      <LockGate>
        <CaseScreen />
      </LockGate>
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  await act(async () => {
    const cid = r.current.cases.addCase({
      issue: 'refund',
      company: 'ShopMart Pvt',
      note: 'Secret fraud note',
    });
    const ph = await addPhoto(cid, 'Order ID', 'file:///pic.jpg');
    r.current.cases.updateCase(cid, {
      resolvedOn: '2026-12-01',
      photos: ph.ok ? [ph.photo] : [],
    });
    r.current.medicines.addMedicine({
      personId: 'me',
      name: 'Metformin 500mg',
      brandPrice: '120',
    });
    r.current.language.setLanguage('hi');
    r.current.language.setLanguage('en');
    r.current.lock.setEnabled(true);
    r.current.lock.setLocked(true);
  });
  await fireEvent.press(screen.getByText('Unlock'));
  await screen.findByText('ShopMart Pvt');
  const fail = jest
    .spyOn(AsyncStorage, 'setItem')
    .mockRejectedValueOnce(new Error('Disk full'));
  await act(async () => {
    await saveData('cases', r.current.cases.cases);
  });
  fail.mockRestore();
  await act(async () => {
    await deleteAllData(
      ['cases', 'people', 'money', 'medicines', 'lock'].map(
        (k) => r.current[k].resetAll
      )
    );
  });
  const logs = [...getLogs(), ...spies.flatMap((s) => s.mock.calls.flat())]
    .map(String)
    .join('\n');
  SECRETS.forEach((s) => expect(logs).not.toContain(s));
  jest.restoreAllMocks();
});
