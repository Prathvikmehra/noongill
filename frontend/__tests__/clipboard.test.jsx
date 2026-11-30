// This file tests CopyButton and NewCase reference Paste interactions with expo-clipboard.
// It verifies helpline/script/draft copying, 2-second "Copied" feedback, and Paste trimming/empty state.
// Run with "npm test" in frontend/ alongside the screen and reminder test suites.

import React from 'react';
import { AccessibilityInfo } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';
import { Tree } from '../utils/testTree';
import { t } from '../data/strings';
import { buildDraft } from '../utils/draft';
import { buildScript } from '../utils/scripts';
import ladders from '../data/content/ladders.json';
import CaseScreen from '../app/(tabs)/fix/case';
import NewCase from '../app/(tabs)/fix/new-case';

const mockParams = {};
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
  cancelAllScheduledNotificationsAsync: jest.fn(async () => {}),
}));
jest.mock('expo-clipboard', () => ({
  setStringAsync: jest.fn(async () => true),
  getStringAsync: jest.fn(async () => ''),
}));
jest.setTimeout(60000);

beforeEach(async () => {
  jest.clearAllMocks();
  jest.useFakeTimers();
  Object.keys(mockParams).forEach((k) => delete mockParams[k]);
  await AsyncStorage.clear();
});

afterEach(() => {
  jest.useRealTimers();
});

test('Case screen copy buttons call Clipboard.setStringAsync for phone, draft, and script', async () => {
  const spy = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
  const ref = { current: null };
  const v = await render(<Tree ctxRef={ref} />);
  await screen.findByTestId('providers-ready');
  let cid;
  await act(async () => {
    cid = ref.current.cases.addCase({
      issue: 'fraud',
      company: 'ScamPay',
      reference: 'TX123',
      fraudWhen: 'hour',
      createdAtMs: Date.now(),
    });
  });
  await v.unmount();

  mockParams.id = cid;
  await render(
    <Tree>
      <CaseScreen />
    </Tree>
  );
  await screen.findByTestId('providers-ready');

  const item = { issue: 'fraud', company: 'ScamPay', reference: 'TX123' };
  const step = ladders.items.find((l) => l.issue === 'fraud').steps[0];
  await fireEvent.press(screen.getByTestId('copy-phone-btn'));
  expect(Clipboard.setStringAsync).toHaveBeenCalledWith('1930');
  expect(screen.getByText(t('common.copied'))).toBeTruthy();
  expect(spy).toHaveBeenCalledWith(t('common.copied'));
  await act(async () => jest.advanceTimersByTime(2000));
  expect(screen.queryByText(t('common.copied'))).toBeNull();

  await fireEvent.press(screen.getByTestId('copy-script-btn'));
  expect(Clipboard.setStringAsync).toHaveBeenCalledWith(
    buildScript(item, step).join('\n')
  );
  await fireEvent.press(screen.getByTestId('copy-draft-btn'));
  expect(Clipboard.setStringAsync).toHaveBeenCalledWith(
    buildDraft(item, step, 'National Cyber Crime Reporting Helpline')
  );
  spy.mockRestore();
});

test('NewCase Paste fills reference trimmed, handles empty clipboard, and never auto-reads', async () => {
  await render(
    <Tree>
      <NewCase />
    </Tree>
  );
  await screen.findByTestId('providers-ready');
  expect(Clipboard.getStringAsync).not.toHaveBeenCalled();

  await fireEvent.press(screen.getByTestId('paste-ref-btn'));
  expect(screen.getByText(t('fix.newCase.clipboardEmpty'))).toBeTruthy();

  Clipboard.getStringAsync.mockResolvedValueOnce('  ORD-9988  ');
  await fireEvent.press(screen.getByTestId('paste-ref-btn'));
  expect(screen.getByDisplayValue('ORD-9988')).toBeTruthy();
  expect(screen.queryByText(t('fix.newCase.clipboardEmpty'))).toBeNull();
});
