// This file tests language switching, Hindi/Gujarati rendering, line heights, and persistence.
// It verifies LanguageCard updates titles without leaving raw keys and survives Tree remounts.
// Run with "npm test" in frontend/ alongside the other screen and context test suites.

import React from 'react';
import { StyleSheet } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Tree } from '../utils/testTree';
import { bundles } from '../data/strings';
import FixHome from '../app/(tabs)/fix/index';
import FindHome from '../app/(tabs)/find/index';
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
  setNotificationChannelAsync: jest.fn(),
  getPermissionsAsync: jest.fn(async () => ({ granted: false })),
  requestPermissionsAsync: jest.fn(async () => ({ granted: false })),
  cancelAllScheduledNotificationsAsync: jest.fn(async () => {}),
  scheduleNotificationAsync: jest.fn(async () => 'id'),
  SchedulableTriggerInputTypes: { DATE: 'date' },
  AndroidImportance: { DEFAULT: 5 },
}));
jest.setTimeout(60000);

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
});

test('Settings chip switches to Hindi with taller line height and persists on remount', async () => {
  const r1 = { current: null };
  const v1 = await render(
    <Tree ctxRef={r1}>
      <SettingsScreen />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  await fireEvent.press(screen.getByText('हिन्दी'));
  await screen.findByText(bundles.hi.settings.title);
  const titleStyle = StyleSheet.flatten(
    screen.getByText(bundles.hi.settings.title).props.style
  );
  expect(titleStyle.lineHeight).toBeGreaterThanOrEqual(
    Math.ceil(titleStyle.fontSize * 1.55)
  );
  await v1.unmount();

  const r2 = { current: null };
  const v2 = await render(
    <Tree ctxRef={r2}>
      <FixHome />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  expect(r2.current.language.language).toBe('hi');
  expect(screen.getByText(bundles.hi.fix.title)).toBeTruthy();
  await v2.unmount();
});

test('Core screens render cleanly in Hindi and Gujarati with zero raw key paths', async () => {
  for (const lang of ['hi', 'gu']) {
    await AsyncStorage.setItem('language', JSON.stringify(lang));
    for (const [El, expected] of [
      [FixHome, bundles[lang].fix.title],
      [FindHome, bundles[lang].find.title],
      [SettingsScreen, bundles[lang].settings.title],
    ]) {
      const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
      const view = await render(
        <Tree>
          <El />
        </Tree>
      );
      await screen.findByTestId('providers-ready');
      expect(screen.getByText(expected)).toBeTruthy();
      expect(screen.queryByText(/^(fix|find|settings|common)\./)).toBeNull();
      expect(warnSpy).not.toHaveBeenCalled();
      warnSpy.mockRestore();
      await view.unmount();
    }
  }
});
