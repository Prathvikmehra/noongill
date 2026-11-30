// This file tests Fix screens and Settings rendering and interaction using Jest and RNTL.
// It mocks AsyncStorage, expo-router, expo-contacts, expo-location, and vector icons.
// Run with "npm test" in frontend/ alongside findScreens.test.jsx and contexts.test.jsx.

import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { Tree } from '../utils/testTree';
import { t } from '../data/strings';
import ladders from '../data/content/ladders.json';
import FixHome from '../app/(tabs)/fix/index';
import NewCase from '../app/(tabs)/fix/new-case';
import CaseScreen from '../app/(tabs)/fix/case';
import MyCases from '../app/(tabs)/fix/my-cases';
import SettingsScreen from '../app/settings';

const mockParams = {};
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => {
  function MockGroup({ children }) {
    return children || null;
  }
  MockGroup.Screen = function MockScreen() {
    return null;
  };
  const routerApi = {
    push: jest.fn(),
    back: jest.fn(),
    replace: jest.fn(),
    navigate: jest.fn(),
    setParams: jest.fn(),
  };
  return {
    router: routerApi,
    useLocalSearchParams: () => mockParams,
    Stack: MockGroup,
    Tabs: MockGroup,
  };
});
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

const setP = (o) => {
  Object.keys(mockParams).forEach((k) => delete mockParams[k]);
  Object.assign(mockParams, o);
};
const mount = async (el, r) => {
  await render(<Tree ctxRef={r}>{el}</Tree>);
  await screen.findByTestId('providers-ready');
};
const tap = (txt) => fireEvent.press(screen.getByText(txt));
const type = (ph, txt) =>
  fireEvent.changeText(screen.getByPlaceholderText(ph), txt);

beforeEach(async () => {
  jest.clearAllMocks();
  setP({});
  await AsyncStorage.clear();
});

test('Fix home shows door cards and routes guessed issue', async () => {
  await mount(<FixHome />);
  expect(screen.getByText(ladders.items[0].title)).toBeTruthy();
  await type(t('fix.whatHappenedPlaceholder'), 'Flipkart order not delivered');
  await tap(t('fix.findRightDoor'));
  expect(router.push).toHaveBeenCalledWith({
    pathname: '/fix/new-case',
    params: { issue: 'refund', note: 'Flipkart order not delivered' },
  });
});

test('New case requires issue before saving', async () => {
  const r = { current: null };
  await mount(<NewCase />, r);
  await tap(t('fix.newCase.saveButton'));
  expect(r.current.cases.cases.length).toBe(0);
  await tap(t('fix.issues.refund'));
  await tap(t('fix.newCase.saveButton'));
  expect(r.current.cases.cases.length).toBe(1);
});

test('Fraud case shows urgent banner and 1930, plus my-cases and settings render', async () => {
  const r = { current: null };
  await mount(<CaseScreen />, r);
  await act(async () => {
    setP({
      id: r.current.cases.addCase({
        id: 'c1',
        issue: 'fraud',
        fraudWhen: 'hour',
        createdAtMs: Date.now(),
      }),
    });
  });
  await mount(<CaseScreen />, r);
  expect(screen.getByText(t('fix.caseDetails.urgentRecent'))).toBeTruthy();
  expect(
    screen.getAllByText(`${t('fix.caseDetails.callButtonPrefix')} 1930`).length
  ).toBeGreaterThanOrEqual(1);
  await mount(<MyCases />);
  expect(screen.getByText(t('fix.myCases.title'))).toBeTruthy();
  await mount(<SettingsScreen />);
  expect(screen.getByText(t('settings.title'))).toBeTruthy();
});
