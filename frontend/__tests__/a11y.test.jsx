// This file tests D10 accessibility roles, labels, states, and live regions across screens.
// Uses getByRole and getAllByRole queries to verify buttons, radios, checkboxes, tabs, headers,
// and accessibilityLiveRegion on UrgentBanner and CopyButton.

import React from 'react';
import { render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Tree } from '../utils/testTree';
import { t } from '../data/strings';
import { NORMAL, seedDataset } from './fixtures';
import FixHome from '../app/(tabs)/fix/index';
import CaseScreen from '../app/(tabs)/fix/case';
import MoneyRadar from '../app/(tabs)/find/money';
import SettingsScreen from '../app/settings';

const mockParams = { id: 'n-c2', personId: 'p-dada' };
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn(), setParams: jest.fn() },
  useLocalSearchParams: () => mockParams,
}));
jest.mock('expo-contacts', () => ({}));
jest.mock('expo-location', () => ({}));
jest.mock('expo-clipboard', () => ({
  setStringAsync: jest.fn(async () => {}),
}));
jest.mock('expo-file-system', () => ({
  Paths: { document: 'file:///doc' },
  Directory: jest.fn(),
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

const countLive = (node) => {
  if (!node || typeof node !== 'object') return 0;
  if (Array.isArray(node)) return node.reduce((s, c) => s + countLive(c), 0);
  const hit = node.props?.accessibilityLiveRegion === 'polite' ? 1 : 0;
  return hit + countLive(node.children);
};

beforeEach(async () => {
  jest.clearAllMocks();
  await seedDataset(AsyncStorage, NORMAL, 'en');
});

const mount = async (el) => {
  const v = await render(<Tree>{el}</Tree>);
  await screen.findByTestId('providers-ready');
  return v;
};

test('D10: roles, labels, states, and live regions work with getByRole across key screens', async () => {
  const counts = { button: 0, header: 0, radio: 0, checkbox: 0, tab: 0 };

  const vFix = await mount(<FixHome />);
  const fixButtons = screen.getAllByRole('button').length;
  const fixHeaders = screen.getAllByRole('header').length;
  expect(fixButtons).toBeGreaterThanOrEqual(9);
  expect(fixHeaders).toBeGreaterThanOrEqual(1);
  counts.button += fixButtons;
  counts.header += fixHeaders;
  expect(screen.getByRole('header', { name: t('fix.title') })).toBeTruthy();
  await vFix.unmount();

  mockParams.id = 'n-c1';
  const vCase1 = await mount(<CaseScreen />);
  expect(
    screen.getByLabelText(t('fix.caseDetails.photo.thumbLabel'))
  ).toBeTruthy();
  expect(
    screen.getByTestId('copy-phone-btn').props.accessibilityLiveRegion
  ).toBe('polite');
  const checks = screen.getAllByRole('checkbox');
  expect(checks.length).toBeGreaterThanOrEqual(4);
  counts.checkbox += checks.length;
  expect(checks[0].props.accessibilityState.checked).toBe(true);
  await vCase1.unmount();

  mockParams.id = 'n-c2';
  const vCase2 = await mount(<CaseScreen />);
  expect(countLive(vCase2.toJSON())).toBeGreaterThanOrEqual(2);
  await vCase2.unmount();

  const vMoney = await mount(<MoneyRadar />);
  const tabs = screen.getAllByRole('tab');
  expect(tabs.length).toBeGreaterThanOrEqual(2);
  counts.tab += tabs.length;
  expect(tabs[1].props.accessibilityState.selected).toBe(true);
  await vMoney.unmount();

  const vSet = await mount(<SettingsScreen />);
  const radios = screen.getAllByRole('radio');
  const setHeaders = screen.getAllByRole('header').length;
  const setButtons = screen.getAllByRole('button').length;
  expect(radios.length).toBeGreaterThanOrEqual(10);
  expect(setHeaders).toBeGreaterThanOrEqual(8);
  expect(setButtons).toBeGreaterThanOrEqual(4);
  counts.radio += radios.length;
  counts.header += setHeaders;
  counts.button += setButtons;
  expect(radios.some((r) => r.props.accessibilityState?.selected)).toBe(true);
  await vSet.unmount();

  console.log('A11Y_ROLE_COUNTS', JSON.stringify(counts));
  expect(counts.button).toBeGreaterThanOrEqual(13);
  expect(counts.header).toBeGreaterThanOrEqual(9);
  expect(counts.radio).toBeGreaterThanOrEqual(10);
  expect(counts.checkbox).toBeGreaterThanOrEqual(4);
  expect(counts.tab).toBeGreaterThanOrEqual(2);
});
