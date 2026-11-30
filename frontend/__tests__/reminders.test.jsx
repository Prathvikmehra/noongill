// This file tests reminder scheduling, cancellation, Settings UI, and Place follow-up reminders.
// It mocks expo-notifications and verifies DATE triggers, case resolution, and deleteAllData.
// Run with "npm test" in frontend/ alongside the existing screen and context test suites.

import React from 'react';
import { Linking } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Tree } from '../utils/testTree';
import { t } from '../data/strings';
import { deleteAllData } from '../utils/deleteAll';
import RemindersSync from '../components/RemindersSync';
import SettingsScreen from '../app/settings';
import PlaceScreen from '../app/(tabs)/find/place';

let mockPerm = { granted: true };
const mockParams = { personId: 'me', placeId: 'udgam' };
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn(), replace: jest.fn() },
  useLocalSearchParams: () => mockParams,
}));
jest.mock('expo-contacts', () => ({}));
jest.mock('expo-location', () => ({}));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  setNotificationChannelAsync: jest.fn(async () => {}),
  getPermissionsAsync: jest.fn(async () => mockPerm),
  requestPermissionsAsync: jest.fn(async () => mockPerm),
  cancelAllScheduledNotificationsAsync: jest.fn(async () => {}),
  scheduleNotificationAsync: jest.fn(async () => 'id'),
  SchedulableTriggerInputTypes: { DATE: 'date' },
}));
jest.mock('expo-local-authentication', () => ({}));
jest.setTimeout(60000);

beforeEach(async () => {
  jest.clearAllMocks();
  mockPerm = { granted: true };
  await AsyncStorage.clear();
});

const mount = async (el, ref) => {
  const v = await render(<Tree ctxRef={ref}>{el}</Tree>);
  await screen.findByTestId('providers-ready');
  return v;
};

test('Turning reminders On schedules DATE triggers, Off cancels, resolve re-syncs', async () => {
  const ref = { current: null };
  await mount(
    <>
      <RemindersSync />
      <SettingsScreen />
    </>,
    ref
  );
  let cid;
  await act(async () => {
    cid = ref.current.cases.addCase({ issue: 'refund', company: 'ShopMart' });
  });
  await fireEvent.press(screen.getByTestId('reminders-on'));
  expect(screen.getByText(t('settings.remindersExplainBody'))).toBeTruthy();
  await fireEvent.press(screen.getByText(t('settings.remindersContinue')));
  await screen.findByText(t('settings.remindersExactNote'));

  const call = Notifications.scheduleNotificationAsync.mock.calls[0][0];
  expect(call.trigger.type).toBe('date');
  expect(call.trigger.date instanceof Date).toBe(true);

  Notifications.scheduleNotificationAsync.mockClear();
  await act(async () => {
    ref.current.cases.updateCase(cid, { resolvedOn: '2026-11-30' });
  });
  expect(Notifications.cancelAllScheduledNotificationsAsync).toHaveBeenCalled();
  expect(Notifications.scheduleNotificationAsync).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByTestId('reminders-off'));
  expect(ref.current.reminders.enabled).toBe(false);
});

test('Denied permission keeps Off and opens settings; Place follow-up checks toggle', async () => {
  const spy = jest.spyOn(Linking, 'openSettings').mockResolvedValue();
  mockPerm = { granted: false };
  const ref = { current: null };
  const v1 = await mount(<SettingsScreen />, ref);
  await fireEvent.press(screen.getByTestId('reminders-on'));
  await fireEvent.press(screen.getByText(t('settings.remindersContinue')));
  await screen.findByText(t('settings.remindersDenied'));
  expect(ref.current.reminders.enabled).toBe(false);
  await fireEvent.press(screen.getByText(t('settings.remindersOpenSettings')));
  expect(spy).toHaveBeenCalled();
  spy.mockRestore();
  await v1.unmount();

  const v2 = await mount(<PlaceScreen />, ref);
  await fireEvent.press(screen.getByText(t('find.place.remindButton')));
  expect(screen.getByText(t('find.place.remindOffError'))).toBeTruthy();
  await v2.unmount();
});

test('deleteAllData cancels reminders and fails closed if cancel throws', async () => {
  await AsyncStorage.setItem('reminders', 'true');
  expect(await deleteAllData([])).toEqual({ ok: true });
  expect(Notifications.cancelAllScheduledNotificationsAsync).toHaveBeenCalled();
  expect(await AsyncStorage.getItem('reminders')).toBeNull();

  const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
  await AsyncStorage.setItem('cases', JSON.stringify([{ id: '1' }]));
  Notifications.cancelAllScheduledNotificationsAsync.mockRejectedValueOnce(
    new Error('fail')
  );
  expect(await deleteAllData([])).toEqual({ ok: false });
  expect(await AsyncStorage.getItem('cases')).not.toBeNull();
  warnSpy.mockRestore();
});
