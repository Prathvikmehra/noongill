// This file verifies deleting a case removes it from storage, updates reminders, and navigates back.
// It renders CaseScreen and RemindersSync with mocked AsyncStorage, Alert, expo-router, and notifications.
// Run with "npm test" in frontend/ alongside screens.test.jsx and reminders.test.jsx.

import React from 'react';
import { Alert } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { Tree } from '../utils/testTree';
import { t } from '../data/strings';
import CaseScreen from '../app/(tabs)/fix/case';
import RemindersSync from '../components/RemindersSync';
import * as remindersMod from '../utils/reminders';

const mockParams = { id: 'c1' };
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: { replace: jest.fn(), back: jest.fn() },
  useLocalSearchParams: () => mockParams,
}));
jest.mock('expo-contacts', () => ({}));
jest.mock('expo-location', () => ({}));
jest.mock('expo-clipboard', () => ({}));
jest.mock('expo-local-authentication', () => ({}));
jest.mock('expo-notifications', () => ({
  SchedulableTriggerInputTypes: { DATE: 'date' },
  setNotificationHandler: jest.fn(),
  getPermissionsAsync: jest.fn(async () => ({
    granted: true,
    status: 'granted',
    canAskAgain: true,
  })),
  cancelAllScheduledNotificationsAsync: jest.fn(async () => {}),
  scheduleNotificationAsync: jest.fn(async () => 'nid'),
}));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.setTimeout(30000);
const mockDirDelete = jest.fn();
jest.mock('expo-file-system', () => ({
  Paths: { document: 'file:///doc' },
  Directory: jest.fn((...parts) => ({
    uri: parts.join('/'),
    exists: true,
    delete: mockDirDelete,
  })),
  File: jest.fn((...parts) => ({ uri: parts.join('/'), exists: false })),
}));

test('Delete this case prompts confirmation, removes case, navigates, and syncs reminders', async () => {
  await AsyncStorage.clear();
  await AsyncStorage.setItem(
    'cases',
    JSON.stringify([{ id: 'c1', issue: 'refund', createdOn: '2026-11-28' }])
  );
  await AsyncStorage.setItem('reminders', 'true');
  const spyAlert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  const spySync = jest.spyOn(remindersMod, 'syncReminders');

  await render(
    <Tree>
      <RemindersSync />
      <CaseScreen />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  await act(async () => {});
  spySync.mockClear();

  await act(async () => {
    fireEvent.press(screen.getByText(t('fix.caseDetails.deleteButton')));
  });
  expect(spyAlert).toHaveBeenCalledTimes(1);
  const [, msg, buttons] = spyAlert.mock.calls[0];
  expect(msg).toBe(t('fix.caseDetails.deleteConfirm'));
  expect(buttons[0].text).toBe(t('fix.caseDetails.deleteCancel'));
  expect(buttons[1].text).toBe(t('fix.caseDetails.deleteConfirmBtn'));

  mockDirDelete.mockImplementationOnce(() => {
    throw new Error('disk busy');
  });
  await act(async () => {
    await buttons[1].onPress();
  });
  expect(router.replace).not.toHaveBeenCalled();
  expect(JSON.parse(await AsyncStorage.getItem('cases')).length).toBe(1);
  expect(screen.getByText(t('fix.caseDetails.deleteFailed'))).toBeTruthy();

  await act(async () => {
    await buttons[1].onPress();
  });
  expect(mockDirDelete).toHaveBeenCalledTimes(2);
  expect(router.replace).toHaveBeenCalledWith('/fix/my-cases');
  expect(JSON.parse(await AsyncStorage.getItem('cases'))).toEqual([]);
  expect(spySync).toHaveBeenCalled();
  spyAlert.mockRestore();
  spySync.mockRestore();
});
