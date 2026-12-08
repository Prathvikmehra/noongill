// This smoke test renders the temporary Text lab screen across en, hi, and gu without crashing.
// It checks that the Copy lab report button and all 13 variant captions (V1 to V13) appear cleanly.
// Run with "npm test" in frontend/ alongside the rest of the screen test suite.

import React from 'react';
import { render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Tree } from '../utils/testTree';
import TextLabScreen from '../app/textlab';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn() },
  useLocalSearchParams: () => ({}),
}));
jest.mock('expo-contacts', () => ({}));
jest.mock('expo-location', () => ({}));
jest.mock('expo-clipboard', () => ({
  setStringAsync: jest.fn(async () => {}),
}));
jest.mock('expo-local-authentication', () => ({}));
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  cancelAllScheduledNotificationsAsync: jest.fn(async () => {}),
}));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.setTimeout(60000);

const CAPTIONS = [
  'V1: Real Button (quiet, new layout)',
  'V2: Old layout (center + flexShrink)',
  'V3: Plain Text (no style)',
  'V4: AppText bold in View stretch',
  'V5: AppText regular weight (not bold)',
  'V6: Bold Text fontSize 16 (no lineHeight)',
  'V7: Bold Text with numberOfLines=2',
  'V8: Text fontFamily sans-serif-medium',
  'V9: Bold Text includeFontPadding=false',
  'V10: Non-breaking space (U+00A0)',
  'V11: Two words as nested Text elements',
  'V12: Primary Button (findRightDoor)',
  'V13: Hard-coded Gujarati and English Buttons',
];

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
});

test('TextLabScreen renders without crashing in en, hi, and gu with all 13 captions', async () => {
  for (const lang of ['en', 'hi', 'gu']) {
    await AsyncStorage.setItem('language', JSON.stringify(lang));
    const view = await render(
      <Tree>
        <TextLabScreen />
      </Tree>
    );
    await screen.findByTestId('providers-ready');
    expect(screen.getByTestId('copy-textlab-btn')).toBeTruthy();
    for (const caption of CAPTIONS) {
      expect(screen.getByText(caption)).toBeTruthy();
    }
    await view.unmount();
  }
});
