// This file tests D4 reminders race serialization and cancel/schedule failure counting.
// Verifies concurrent syncReminders calls execute sequentially and drop stale queued plans.

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { syncReminders } from '../utils/reminders';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  setNotificationChannelAsync: jest.fn(async () => {}),
  getPermissionsAsync: jest.fn(async () => ({ granted: true })),
  requestPermissionsAsync: jest.fn(async () => ({ granted: true })),
  cancelAllScheduledNotificationsAsync: jest.fn(async () => {}),
  scheduleNotificationAsync: jest.fn(async () => 'id'),
  SchedulableTriggerInputTypes: { DATE: 'date' },
}));
jest.setTimeout(30000);

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
});

test('D4: syncReminders serializes overlapping plans to latest and counts failures cleanly', async () => {
  const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
  const scheduled = [];
  Notifications.cancelAllScheduledNotificationsAsync.mockImplementation(
    async () => {
      scheduled.length = 0;
    }
  );
  Notifications.scheduleNotificationAsync.mockImplementation(
    async ({ identifier }) => {
      scheduled.push(identifier);
      return identifier;
    }
  );
  const p1 = [
    { id: 'case-open-1', title: 'A', body: 'B', date: new Date(2030, 0, 2, 9) },
  ];
  const p2 = [
    { id: 'med-1', title: 'M', body: 'B', date: new Date(2030, 0, 3, 9) },
  ];
  await Promise.all([syncReminders(p1), syncReminders(p2)]);
  expect(scheduled).toEqual(['med-1']);

  Notifications.scheduleNotificationAsync.mockRejectedValueOnce(
    new Error('os fail')
  );
  expect(await syncReminders(p1)).toEqual({
    scheduled: 0,
    failed: 1,
    permission: true,
  });
  Notifications.cancelAllScheduledNotificationsAsync.mockRejectedValueOnce(
    new Error('cancel fail')
  );
  expect(await syncReminders(p1)).toEqual({
    scheduled: 0,
    failed: 1,
    permission: true,
  });
  warnSpy.mockRestore();
});
