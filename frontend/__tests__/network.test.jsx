// This file tests offline/online/unknown network state handling in content.js, useNetwork, and Settings.
// It mocks expo-network, AsyncStorage, and global.fetch without real network calls.
// Run with "npm test" in frontend/ alongside contexts.test.jsx and appReadyAndDebug.test.jsx.

import React from 'react';
import { render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Network from 'expo-network';
import { Tree } from '../utils/testTree';
import { loadContent } from '../utils/content';
import { t } from '../data/strings';
import SettingsScreen from '../app/settings';

let mockListener = null;

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn() },
}));
jest.mock('expo-network', () => ({
  getNetworkStateAsync: jest.fn(async () => ({ isConnected: true })),
  addNetworkStateListener: jest.fn((cb) => {
    mockListener = cb;
    return { remove: jest.fn() };
  }),
}));
jest.mock('expo-contacts', () => ({}));
jest.mock('expo-location', () => ({}));
jest.mock('expo-clipboard', () => ({}));
jest.mock('expo-local-authentication', () => ({}));
jest.mock('expo-file-system', () => ({
  Paths: { document: 'file:///doc' },
  Directory: jest.fn(() => ({})),
  File: jest.fn(() => ({})),
}));
jest.mock('expo-notifications', () => ({
  cancelAllScheduledNotificationsAsync: jest.fn(async () => {}),
}));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.setTimeout(30000);

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
  mockListener = null;
  global.fetch = jest.fn();
});

test('Offline skips fetch and uses saved copy or bundled fallback', async () => {
  Network.getNetworkStateAsync.mockResolvedValueOnce({
    isConnected: false,
    isInternetReachable: false,
  });
  const cached = {
    items: [{ id: 'saved-1' }],
    version: 2,
    updatedOn: '2026-12-01',
  };
  await AsyncStorage.setItem('content_contacts', JSON.stringify(cached));
  const resSaved = await loadContent('contacts', {
    apiUrl: 'http://test.local',
  });
  expect(global.fetch).not.toHaveBeenCalled();
  expect(resSaved.source).toBe('cache');
  expect(resSaved.items[0].id).toBe('saved-1');

  await AsyncStorage.clear();
  Network.getNetworkStateAsync.mockResolvedValueOnce({ isConnected: false });
  const resBundled = await loadContent('contacts', {
    apiUrl: 'http://test.local',
  });
  expect(global.fetch).not.toHaveBeenCalled();
  expect(resBundled.source).toBe('bundled');
});

test('Online fetches as before; unknown state still tries fetch with timeout', async () => {
  const c = {
    id: 'n1',
    name: 'Test',
    phone: '1915',
    website: null,
    hours: null,
    languages: null,
    note: null,
    verifiedOn: null,
    verifiedAgainst: null,
  };
  const net = { version: 3, updatedOn: '2026-12-01', items: [c] };
  global.fetch.mockResolvedValue({ ok: true, json: async () => net });
  Network.getNetworkStateAsync.mockResolvedValueOnce({ isConnected: true });
  const onlineRes = await loadContent('contacts', {
    apiUrl: 'http://test.local',
  });
  expect(global.fetch).toHaveBeenCalledTimes(1);
  expect(onlineRes.source).toBe('network');

  Network.getNetworkStateAsync.mockResolvedValueOnce({});
  const unknownRes = await loadContent('contacts', {
    apiUrl: 'http://test.local',
  });
  expect(global.fetch).toHaveBeenCalledTimes(2);
  expect(unknownRes.source).toBe('network');
});

test('Settings shows offline note and Network: offline when disconnected', async () => {
  Network.getNetworkStateAsync.mockResolvedValue({ isConnected: false });
  await render(
    <Tree>
      <SettingsScreen />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  await screen.findByText(t('settings.offlineNote'));
  const dbg = screen.getByTestId('debug-info-text');
  expect(dbg.props.children).toContain('Network: offline');
  expect(typeof mockListener).toBe('function');
});
