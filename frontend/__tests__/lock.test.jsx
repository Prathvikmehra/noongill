// This file tests LockGate, LockScreen, LockCard, and AppState timing (>60s vs <=10s).
// It mocks expo-local-authentication and controls Date.now() to verify relocking behavior.
// Run with "npm test" in frontend/ alongside the other screen and reminder suites.

import React from 'react';
import { AppState, Linking } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuth from 'expo-local-authentication';
import { Tree } from '../utils/testTree';
import { t } from '../data/strings';
import LockGate from '../components/LockGate';
import FixHome from '../app/(tabs)/fix/index';
import SettingsScreen from '../app/settings';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn(), replace: jest.fn() },
  useLocalSearchParams: () => ({}),
}));
jest.mock('expo-contacts', () => ({}));
jest.mock('expo-location', () => ({}));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  cancelAllScheduledNotificationsAsync: jest.fn(async () => {}),
}));
jest.mock('expo-local-authentication', () => ({
  hasHardwareAsync: jest.fn(async () => true),
  isEnrolledAsync: jest.fn(async () => true),
  authenticateAsync: jest.fn(async () => ({ success: true })),
}));
jest.setTimeout(60000);

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
});

test('Lock On hides FixHome, failed unlock stays locked, success unlocks, AppState >60s relocks', async () => {
  let listener;
  const subSpy = jest
    .spyOn(AppState, 'addEventListener')
    .mockImplementation((_, cb) => {
      listener = cb;
      return { remove: jest.fn() };
    });
  let clock = 1000000;
  const nowSpy = jest.spyOn(Date, 'now').mockImplementation(() => clock);
  await AsyncStorage.setItem('lock', 'true');

  await render(
    <Tree>
      <LockGate>
        <FixHome />
      </LockGate>
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  expect(screen.getByTestId('lock-screen')).toBeTruthy();
  expect(screen.queryByText(t('fix.title'))).toBeNull();

  LocalAuth.authenticateAsync.mockResolvedValueOnce({
    success: false,
    error: 'user_cancel',
  });
  await fireEvent.press(screen.getByText(t('settings.lockUnlockButton')));
  expect(screen.getByText(t('settings.lockFailed'))).toBeTruthy();
  expect(screen.queryByText(t('fix.title'))).toBeNull();

  LocalAuth.authenticateAsync.mockResolvedValueOnce({ success: true });
  await fireEvent.press(screen.getByText(t('settings.lockUnlockButton')));
  await screen.findByText(t('fix.title'));

  await act(async () => listener('background'));
  clock += 10000;
  await act(async () => listener('active'));
  expect(screen.getByText(t('fix.title'))).toBeTruthy();

  await act(async () => listener('background'));
  clock += 61000;
  await act(async () => listener('active'));
  expect(screen.getByTestId('lock-screen')).toBeTruthy();
  expect(screen.queryByText(t('fix.title'))).toBeNull();

  subSpy.mockRestore();
  nowSpy.mockRestore();
});

test('Settings LockCard keeps lock Off when no hardware/enrollment and opens settings', async () => {
  const linkSpy = jest.spyOn(Linking, 'openSettings').mockResolvedValue();
  LocalAuth.hasHardwareAsync.mockResolvedValueOnce(false);
  const ref = { current: null };
  await render(
    <Tree ctxRef={ref}>
      <SettingsScreen />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  await fireEvent.press(screen.getByTestId('lock-on'));
  await screen.findByText(t('settings.lockNoHardware'));
  expect(ref.current.lock.enabled).toBe(false);
  await fireEvent.press(screen.getByText(t('settings.lockOpenSettings')));
  expect(linkSpy).toHaveBeenCalled();
  linkSpy.mockRestore();
});
