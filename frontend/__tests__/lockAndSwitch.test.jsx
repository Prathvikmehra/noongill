// This file tests D7 (LockGate privacy across private screens) and D13b (rapid language switches).
// Asserts private NORMAL dataset strings stay absent while locked and evidence ticks survive en->hi->gu->en.

import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuth from 'expo-local-authentication';
import { Tree } from '../utils/testTree';
import { t } from '../data/strings';
import { NORMAL, seedDataset } from './fixtures';
import LockGate from '../components/LockGate';
import MyCases from '../app/(tabs)/fix/my-cases';
import CaseScreen from '../app/(tabs)/fix/case';
import MedicineScreen from '../app/(tabs)/find/medicine';
import MoneyRadar from '../app/(tabs)/find/money';
import PlaceScreen from '../app/(tabs)/find/place';
import SettingsScreen from '../app/settings';

const mockParams = { id: 'n-c1', personId: 'p-dada', placeId: 'udgam' };
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn(), setParams: jest.fn() },
  useLocalSearchParams: () => mockParams,
}));
jest.mock('expo-contacts', () => ({}));
jest.mock('expo-location', () => ({}));
jest.mock('expo-clipboard', () => ({}));
jest.mock('expo-file-system', () => ({
  Paths: { document: 'file:///doc' },
  Directory: jest.fn(() => ({ exists: false })),
  File: jest.fn((_, ...p) => ({
    uri: `file:///doc/${p.join('/')}`,
    exists: false,
  })),
}));
jest.mock('expo-network', () => ({
  getNetworkStateAsync: jest.fn(async () => ({ isConnected: true })),
}));
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  cancelAllScheduledNotificationsAsync: jest.fn(async () => {}),
}));
jest.mock('expo-local-authentication', () => ({
  hasHardwareAsync: jest.fn(async () => true),
  isEnrolledAsync: jest.fn(async () => true),
  authenticateAsync: jest.fn(async () => ({ success: true })),
}));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.setTimeout(60000);

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
  global.fetch = jest.fn();
});

test('D7: LockGate hides NORMAL dataset private screens until unlocked', async () => {
  await seedDataset(AsyncStorage, NORMAL, 'en');
  await AsyncStorage.setItem('lock', 'true');
  const view = await render(
    <Tree>
      <LockGate>
        <MyCases />
        <CaseScreen />
        <MoneyRadar />
        <PlaceScreen />
        <MedicineScreen />
      </LockGate>
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  const lockedText = JSON.stringify(view.toJSON());
  [
    'ShopMart Pvt',
    'Dada Ji',
    'Amlodipine 5mg',
    'Secret fraud note',
    'Private bank note',
  ].forEach((s) => expect(lockedText).not.toContain(s));
  await fireEvent.press(screen.getByText('Unlock'));
  await screen.findByText('Amlodipine 5mg');
  expect(screen.getAllByText('ShopMart Pvt').length).toBeGreaterThanOrEqual(1);
  expect(LocalAuth.authenticateAsync).toHaveBeenCalled();
  await view.unmount();
});

test('D13b: Settings en->hi->gu->en while content loads keeps evidence tick and shows zero raw keys', async () => {
  await seedDataset(AsyncStorage, NORMAL, 'en');
  const ref = { current: null };
  let finishFetch;
  const origEnv = process.env.EXPO_PUBLIC_API_URL;
  process.env.EXPO_PUBLIC_API_URL = 'http://slow.local';
  global.fetch.mockImplementation(
    () =>
      new Promise((r) => {
        finishFetch = r;
      })
  );
  const view = await render(
    <Tree ctxRef={ref}>
      <SettingsScreen />
      <CaseScreen />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  expect(ref.current.cases.cases[0].evidence['Order ID']).toBe(true);
  await fireEvent.press(screen.getByText('हिन्दी'));
  await fireEvent.press(screen.getByText('ગુજરાતી'));
  await fireEvent.press(screen.getByText('English'));
  expect(JSON.stringify(view.toJSON())).not.toMatch(
    /\b(?:fix|find|settings)\.[a-zA-Z0-9_.]+\b/
  );
  expect(ref.current.cases.cases[0].evidence['Order ID']).toBe(true);
  expect(screen.getByText(t('fix.caseDetails.evidenceTitle'))).toBeTruthy();
  if (finishFetch) finishFetch({ ok: false });
  process.env.EXPO_PUBLIC_API_URL = origEnv;
  await view.unmount();
});
