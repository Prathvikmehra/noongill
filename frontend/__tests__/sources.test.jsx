// This file verifies the Sources and checks screen renders contacts dynamically from data.
// It checks bundled contacts counts, unverified null-source rules, and link opening via Settings.
// Run with "npm test" in frontend/ alongside settings and screen suites.

import React from 'react';
import { Linking } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { Tree } from '../utils/testTree';
import { t } from '../data/strings';
import contactsData from '../data/content/contacts.json';
import SourcesScreen from '../app/sources';
import SettingsScreen from '../app/settings';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn() },
}));
jest.mock('expo-contacts', () => ({}));
jest.mock('expo-location', () => ({}));
jest.mock('expo-clipboard', () => ({}));
jest.mock('expo-local-authentication', () => ({}));
jest.mock('expo-network', () => ({
  getNetworkStateAsync: jest.fn(async () => ({})),
}));
jest.mock('expo-file-system', () => ({}));
jest.mock('expo-notifications', () => ({}));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.setTimeout(30000);

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
});

test('Settings opens SourcesScreen showing every bundled contact and exact unchecked count', async () => {
  await render(
    <Tree>
      <SettingsScreen />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  await act(async () =>
    fireEvent.press(screen.getByText(t('settings.sourcesButton')))
  );
  expect(router.push).toHaveBeenCalledWith('/sources');

  await render(
    <Tree>
      <SourcesScreen />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  for (const c of contactsData.items) {
    expect(screen.getAllByText(c.name).length).toBe(1);
  }
  const nullCount = contactsData.items.filter((c) => !c.verifiedOn).length;
  const checkedCount = contactsData.items.length - nullCount;
  expect(
    screen.getByText(`${checkedCount} of ${contactsData.items.length} checked`)
  ).toBeTruthy();
  expect(screen.getByText(`${nullCount} not checked yet`)).toBeTruthy();
  expect(screen.getAllByText(t('settings.sourcesNotChecked')).length).toBe(
    nullCount
  );

  const spyUrl = jest.spyOn(Linking, 'openURL').mockResolvedValueOnce();
  await act(async () =>
    fireEvent.press(screen.getAllByText(t('settings.sourcesOpenBtn'))[0])
  );
  expect(spyUrl).toHaveBeenCalledWith(contactsData.items[0].verifiedAgainst);
  spyUrl.mockRestore();
});

test('Added contact appears dynamically; date without https source shows Not checked yet', async () => {
  const custom = {
    version: 1,
    updatedOn: '2026-12-01',
    items: [
      {
        id: 'c-ok',
        name: 'Checked Desk',
        phone: '100',
        website: 'https://ok.gov.in',
        verifiedOn: '2026-11-26',
        verifiedAgainst: 'https://ok.gov.in/src',
      },
      {
        id: 'c-bad',
        name: 'Unproven Desk',
        phone: '101',
        website: null,
        verifiedOn: '2026-11-20',
        verifiedAgainst: null,
      },
    ],
  };
  await AsyncStorage.setItem('content_contacts', JSON.stringify(custom));
  await render(
    <Tree>
      <SourcesScreen />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  expect(screen.getByText('Checked Desk')).toBeTruthy();
  expect(screen.getByText('Unproven Desk')).toBeTruthy();
  expect(screen.getByText('1 of 2 checked')).toBeTruthy();
  expect(screen.getByText('1 not checked yet')).toBeTruthy();
  expect(screen.queryByText(/20 Nov 2026/)).toBeNull();
  expect(screen.getAllByText(t('settings.sourcesOpenBtn')).length).toBe(1);
});
