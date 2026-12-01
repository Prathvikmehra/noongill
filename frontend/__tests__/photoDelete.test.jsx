// This file tests photo deletion on PhotoViewScreen, removeCasePhotos, and deleteAllData fail-closed.
// It mocks expo-file-system, AsyncStorage, expo-router, and Alert to simulate storage failure.
// Run with "npm test" in frontend/ alongside photos.test.jsx and deleteCase.test.jsx.

import React from 'react';
import { Alert } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { Tree } from '../utils/testTree';
import { t } from '../data/strings';
import PhotoViewScreen from '../app/(tabs)/fix/photo-view';
import { deleteAllData } from '../utils/deleteAll';
import { removeCasePhotos } from '../utils/photos';

const mockParams = { caseId: 'c1', photoId: 'p1' };
const mockFs = { failDel: false, deletedDirs: [], deletedFiles: [] };

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: { back: jest.fn() },
  useLocalSearchParams: () => mockParams,
}));
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  cancelAllScheduledNotificationsAsync: jest.fn(async () => {}),
}));
jest.mock('expo-contacts', () => ({}));
jest.mock('expo-location', () => ({}));
jest.mock('expo-clipboard', () => ({}));
jest.mock('expo-local-authentication', () => ({}));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.mock('expo-file-system', () => ({
  Paths: { document: 'file:///doc' },
  Directory: jest.fn((...parts) => ({
    uri: parts.join('/'),
    exists: true,
    delete: () => {
      if (mockFs.failDel) throw new Error('disk locked');
      mockFs.deletedDirs.push(parts.join('/'));
    },
  })),
  File: jest.fn((...parts) => ({
    uri: parts.join('/'),
    exists: true,
    delete: () => {
      if (mockFs.failDel) throw new Error('disk locked');
      mockFs.deletedFiles.push(parts.join('/'));
    },
  })),
}));
jest.setTimeout(30000);

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
  mockFs.failDel = false;
  mockFs.deletedDirs = [];
  mockFs.deletedFiles = [];
});

test('Deleting a photo removes file and case photo record on confirm', async () => {
  const p = {
    id: 'p1',
    evidence: 'Order ID',
    file: 'evidence/c1/p1.jpg',
    addedOn: '2026-11-28',
  };
  const c = { id: 'c1', issue: 'refund', createdOn: '2026-11-28', photos: [p] };
  await AsyncStorage.setItem('cases', JSON.stringify([c]));
  const spy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  await render(
    <Tree>
      <PhotoViewScreen />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  await act(async () =>
    fireEvent.press(screen.getByText(t('fix.caseDetails.photo.deleteBtn')))
  );
  mockFs.failDel = true;
  await act(async () => await spy.mock.calls[0][2][1].onPress());
  expect(router.back).not.toHaveBeenCalled();
  expect(JSON.parse(await AsyncStorage.getItem('cases'))[0].photos.length).toBe(
    1
  );
  expect(
    screen.getByText(t('fix.caseDetails.photo.deleteFailed'))
  ).toBeTruthy();

  mockFs.failDel = false;
  await act(async () => await spy.mock.calls[0][2][1].onPress());
  expect(mockFs.deletedFiles).toEqual(['file:///doc/evidence/c1/p1.jpg']);
  expect(JSON.parse(await AsyncStorage.getItem('cases'))[0].photos).toEqual([]);
  expect(router.back).toHaveBeenCalled();
  spy.mockRestore();
});

test('removeCasePhotos deletes folder; deleteAllData fails closed when folder delete throws', async () => {
  expect(await removeCasePhotos('c42')).toEqual({ ok: true });
  expect(mockFs.deletedDirs).toEqual(['file:///doc/evidence/c42']);
  await AsyncStorage.setItem('cases', JSON.stringify([{ id: 'c1' }]));
  mockFs.failDel = true;
  expect(await deleteAllData([])).toEqual({ ok: false });
  expect(await AsyncStorage.getItem('cases')).not.toBeNull();
  mockFs.failDel = false;
  expect(await deleteAllData([])).toEqual({ ok: true });
  expect(mockFs.deletedDirs).toContain('file:///doc/evidence');
  expect(await AsyncStorage.getItem('cases')).toBeNull();
});
