// This file crawls all 14 screens across EMPTY, NORMAL, WEIRD, and LARGE datasets in en, hi, gu.
// Checks zero crashes, zero NaN/undefined/null/[object Object] or raw keys, and presses every button.
// Run with "npm test" in frontend/ to verify every route and language stays resilient.

import React from 'react';
import { Alert, Linking, Share } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Tree } from '../utils/testTree';
import { EMPTY, LARGE, NORMAL, WEIRD, seedDataset } from './fixtures';

const mockParams = {};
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
  useLocalSearchParams: () => mockParams,
}));
jest.mock('expo-contacts', () => ({
  getPermissionsAsync: async () => ({ status: 'denied' }),
}));
jest.mock('expo-location', () => ({
  requestForegroundPermissionsAsync: async () => ({ status: 'denied' }),
}));
jest.mock('expo-camera', () => ({
  useCameraPermissions: () => [
    { granted: false },
    async () => ({ granted: false }),
  ],
}));
jest.mock('expo-image-picker', () => ({
  launchImageLibraryAsync: async () => ({ canceled: true }),
}));
jest.mock('expo-clipboard', () => ({
  setStringAsync: async () => {},
  getStringAsync: async () => '',
}));
jest.mock('expo-file-system', () => ({
  Paths: { document: 'file:///doc' },
  Directory: jest.fn(),
  File: jest.fn(() => ({ uri: 'file:///doc/x' })),
}));
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  cancelAllScheduledNotificationsAsync: async () => {},
}));
jest.mock('expo-local-authentication', () => ({
  hasHardwareAsync: async () => false,
}));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.setTimeout(120000);

const SCREENS = [
  ...['index', 'new-case', 'case', 'my-cases', 'photo', 'photo-view'].map(
    (s) => `(tabs)/fix/${s}`
  ),
  ...['index', 'money', 'place', 'person', 'medicine', 'medicine-form'].map(
    (s) => `(tabs)/find/${s}`
  ),
  'settings',
  'sources',
].map((p) => require(`../app/${p}`).default);
const BAD =
  /\b(NaN|undefined|null)\b|\[object Object\]|\b(?:common|fix|find|settings|scripts|reminders)\.[a-zA-Z0-9_.]+\b/;
const textOf = (n, out = []) => {
  if (typeof n === 'string' || typeof n === 'number') out.push(String(n));
  else if (Array.isArray(n)) n.forEach((c) => textOf(c, out));
  else if (n?.children) textOf(n.children, out);
  return out;
};

beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  jest.spyOn(Linking, 'openURL').mockResolvedValue();
  jest.spyOn(Linking, 'openSettings').mockResolvedValue();
  jest.spyOn(Share, 'share').mockResolvedValue({ action: 'sharedAction' });
});
afterEach(() => jest.restoreAllMocks());

test('D3: all 14 screens x 4 datasets x 3 languages render and press buttons', async () => {
  let combos = 0;
  let presses = 0;
  for (const ds of [EMPTY, NORMAL, WEIRD, LARGE]) {
    Object.keys(mockParams).forEach((k) => delete mockParams[k]);
    Object.assign(mockParams, ds.params);
    for (const lang of ['en', 'hi', 'gu']) {
      await seedDataset(AsyncStorage, ds, lang);
      for (const Comp of SCREENS) {
        const view = await render(
          <Tree>
            <Comp />
          </Tree>
        );
        await screen.findByTestId('providers-ready');
        expect(textOf(view.toJSON()).join(' ')).not.toMatch(BAD);
        for (const b of screen.queryAllByRole('button')) {
          if (!b.props.disabled) {
            await fireEvent.press(b);
            presses += 1;
          }
        }
        await view.unmount();
        combos += 1;
      }
    }
  }
  console.log(`CRAWL_REPORT combos=${combos} presses=${presses}`);
  expect(combos).toBe(168);
  expect(presses).toBeGreaterThanOrEqual(700);
});
