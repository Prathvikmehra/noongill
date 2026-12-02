// This file times rendering MyCases and MedicineScreen with the LARGE dataset (300 cases, 200 meds).
// Verifies FlatList keeps initial render well under 2 seconds and mounts virtualized rows cleanly.

import React from 'react';
import { render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Tree } from '../utils/testTree';
import { LARGE, seedDataset } from './fixtures';
import MyCases from '../app/(tabs)/fix/my-cases';
import MedicineScreen from '../app/(tabs)/find/medicine';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn() },
  useLocalSearchParams: () => ({ personId: 'me' }),
}));
jest.mock('expo-contacts', () => ({}));
jest.mock('expo-location', () => ({}));
jest.mock('expo-clipboard', () => ({}));
jest.mock('expo-file-system', () => ({
  Paths: { document: 'file:///doc' },
  Directory: jest.fn(() => ({ exists: false })),
  File: jest.fn(() => ({ uri: 'file:///doc/x' })),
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

test('D11: LARGE dataset MyCases (300 cases) and Medicine (200 medicines) render < 2000ms', async () => {
  await seedDataset(AsyncStorage, LARGE, 'en');
  const warm = await render(<Tree />);
  await screen.findByTestId('providers-ready');
  await warm.unmount();
  for (const [label, Comp] of [
    ['MyCases', MyCases],
    ['Medicine', MedicineScreen],
  ]) {
    const start = Date.now();
    const view = await render(
      <Tree>
        <Comp />
      </Tree>
    );
    await screen.findByTestId('providers-ready');
    const ms = Date.now() - start;
    console.log(`LARGE_RENDER ${label}=${ms}ms`);
    expect(ms).toBeLessThan(2000);
    await view.unmount();
  }
});
