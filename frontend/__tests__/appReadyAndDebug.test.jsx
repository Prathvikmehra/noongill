// This file tests AppReadyGate splash hiding (ready vs 3s timeout) and DebugInfoCard privacy.
// It verifies SplashScreen.hideAsync runs at most once and debug info prints counts, never names.
// Run with "npm test" in frontend/ alongside the lock, reminder, and screen test suites.

import React from 'react';
import { Text } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SplashScreen from 'expo-splash-screen';
import * as Clipboard from 'expo-clipboard';
import { Tree } from '../utils/testTree';
import AppReadyGate from '../components/AppReadyGate';
import SettingsScreen from '../app/settings';
import { clearLogs, logWarn } from '../utils/log';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn(), replace: jest.fn() },
  useLocalSearchParams: () => ({}),
}));
jest.mock('expo-font', () => ({ useFonts: () => [true, null] }));
jest.mock('expo-splash-screen', () => ({
  preventAutoHideAsync: jest.fn(async () => {}),
  hideAsync: jest.fn(async () => {}),
}));
jest.mock('expo-constants', () => ({ expoConfig: { version: '1.0.0' } }));
jest.mock('expo-clipboard', () => ({
  setStringAsync: jest.fn(async () => true),
  getStringAsync: jest.fn(async () => ''),
}));
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  cancelAllScheduledNotificationsAsync: jest.fn(async () => {}),
}));
jest.mock('expo-local-authentication', () => ({}));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.setTimeout(60000);

beforeEach(async () => {
  jest.clearAllMocks();
  clearLogs();
  await AsyncStorage.clear();
});

test('AppReadyGate hides splash once when all contexts finish loading', async () => {
  await render(
    <Tree>
      <AppReadyGate>
        <Text>ok</Text>
      </AppReadyGate>
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  expect(SplashScreen.hideAsync).toHaveBeenCalledTimes(1);
});

test('AppReadyGate hides splash once after 3s timeout and logs warning', async () => {
  jest.useFakeTimers();
  const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
  const getSpy = jest
    .spyOn(AsyncStorage, 'getItem')
    .mockImplementation(() => new Promise(() => {}));
  await render(
    <Tree>
      <AppReadyGate>
        <Text>ok</Text>
      </AppReadyGate>
    </Tree>
  );
  expect(SplashScreen.hideAsync).not.toHaveBeenCalled();
  await act(async () => jest.advanceTimersByTime(3000));
  expect(SplashScreen.hideAsync).toHaveBeenCalledTimes(1);
  expect(warnSpy).toHaveBeenCalled();
  getSpy.mockRestore();
  warnSpy.mockRestore();
  jest.useRealTimers();
});

test('DebugInfoCard shows counts only and copies debug info without leaking names or amounts', async () => {
  const ref = { current: null };
  await render(
    <Tree ctxRef={ref}>
      <SettingsScreen />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
  await act(async () => {
    logWarn('Test warning entry');
    ref.current.cases.addCase({
      issue: 'refund',
      company: 'SecretShop',
      amount: '98765',
      note: 'PrivateNote',
    });
  });
  warnSpy.mockRestore();

  const text = screen.getByTestId('debug-info-text').props.children;
  expect(text).toContain('v1 |');
  expect(text).toContain('1 cases');
  expect(text).toContain('Test warning entry');
  expect(text).not.toContain('SecretShop');
  expect(text).not.toContain('98765');
  expect(text).not.toContain('PrivateNote');

  await fireEvent.press(screen.getByTestId('copy-debug-btn'));
  expect(Clipboard.setStringAsync).toHaveBeenCalledWith(text);
});
