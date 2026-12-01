// This file tests evidence photo gallery pick, camera denial fallback, and ticking evidence.
// It mocks expo-camera, expo-file-system, expo-image-picker, and expo-router.
// Run with "npm test" in frontend/ alongside photoDelete.test.jsx and deleteCase.test.jsx.

import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Tree } from '../utils/testTree';
import { t } from '../data/strings';
import AddPhotoScreen from '../app/(tabs)/fix/photo';

const mockParams = {};
const mockFs = { copy: jest.fn(async () => {}) };
const mockCamPerm = { granted: false };
const mockReqPerm = jest.fn(async () => mockCamPerm);

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: { back: jest.fn(), push: jest.fn(), replace: jest.fn() },
  useLocalSearchParams: () => mockParams,
}));
jest.mock('expo-file-system', () => ({
  Paths: { document: 'file:///doc' },
  Directory: jest.fn((...p) => ({ uri: p.join('/'), create: jest.fn() })),
  File: jest.fn((...p) => ({
    uri: p.join('/'),
    exists: true,
    copy: (...a) => mockFs.copy(p.join('/'), ...a),
  })),
}));
jest.mock('expo-camera', () => ({
  useCameraPermissions: () => [mockCamPerm, mockReqPerm],
  CameraView: () => null,
}));
jest.mock('expo-image-picker', () => ({
  launchImageLibraryAsync: jest.fn(async () => ({ canceled: true })),
}));
jest.mock('expo-contacts', () => ({}));
jest.mock('expo-location', () => ({}));
jest.mock('expo-clipboard', () => ({}));
jest.mock('expo-local-authentication', () => ({}));
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  cancelAllScheduledNotificationsAsync: jest.fn(async () => {}),
}));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.setTimeout(30000);

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
  mockCamPerm.granted = false;
  Object.keys(mockParams).forEach((k) => delete mockParams[k]);
});

test('Gallery pick saves photo record and ticks evidence item', async () => {
  const c = { id: 'c1', issue: 'refund', createdOn: '2026-11-28' };
  await AsyncStorage.setItem('cases', JSON.stringify([c]));
  Object.assign(mockParams, { caseId: 'c1', evidenceKey: 'Order ID' });
  const picked = { canceled: false, assets: [{ uri: 'file:///p.jpg' }] };
  ImagePicker.launchImageLibraryAsync.mockResolvedValueOnce(picked);
  await render(
    <Tree>
      <AddPhotoScreen />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  await act(async () => {
    fireEvent.press(screen.getByText(t('fix.caseDetails.photo.chooseGallery')));
  });
  const saved = JSON.parse(await AsyncStorage.getItem('cases'));
  expect(saved[0].photos[0].evidence).toBe('Order ID');
  expect(saved[0].photos[0].file).toMatch(/^evidence\/c1\/.*\.jpg$/);
  expect(saved[0].evidence['Order ID']).toBe(true);
  expect(mockFs.copy).toHaveBeenCalledTimes(1);
  expect(router.back).toHaveBeenCalled();
});

test('Denied camera shows calm message and gallery button still works', async () => {
  const c = { id: 'c1', issue: 'refund', createdOn: '2026-11-28' };
  await AsyncStorage.setItem('cases', JSON.stringify([c]));
  Object.assign(mockParams, { caseId: 'c1', evidenceKey: 'Order ID' });
  await render(
    <Tree>
      <AddPhotoScreen />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  await act(async () => {
    fireEvent.press(screen.getByText(t('fix.caseDetails.photo.takePhoto')));
  });
  await act(async () => {
    fireEvent.press(screen.getByText(t('fix.caseDetails.photo.continueBtn')));
  });
  expect(
    screen.getByText(t('fix.caseDetails.photo.deniedCamera'))
  ).toBeTruthy();
  const picked = { canceled: false, assets: [{ uri: 'file:///g.jpg' }] };
  ImagePicker.launchImageLibraryAsync.mockResolvedValueOnce(picked);
  await act(async () => {
    fireEvent.press(screen.getByText(t('fix.caseDetails.photo.chooseGallery')));
  });
  const saved = JSON.parse(await AsyncStorage.getItem('cases'));
  expect(saved[0].photos.length).toBe(1);
});
