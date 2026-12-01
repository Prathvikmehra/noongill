// This file verifies every Button title renders in full without clipping or truncation.
// It checks FixHome, FindHome, SettingsScreen, and MoneyRadarScreen across en, hi, and gu.
// Run with "npm test" in frontend/ alongside the other screen and language suites.

import React from 'react';
import { act, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Tree } from '../utils/testTree';
import { bundles } from '../data/strings';
import FixHome from '../app/(tabs)/fix/index';
import FindHome from '../app/(tabs)/find/index';
import MoneyRadar from '../app/(tabs)/find/money';
import SettingsScreen from '../app/settings';

const mockParams = {};
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: {
    push: jest.fn(),
    back: jest.fn(),
    replace: jest.fn(),
    setParams: jest.fn(),
  },
  useLocalSearchParams: () => mockParams,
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
jest.setTimeout(60000);

beforeEach(async () => {
  jest.clearAllMocks();
  Object.keys(mockParams).forEach((k) => delete mockParams[k]);
  await AsyncStorage.clear();
});

test('Every Button title renders the full string in en, hi, and gu', async () => {
  for (const lang of ['en', 'hi', 'gu']) {
    const s = bundles[lang];
    await AsyncStorage.setItem('language', JSON.stringify(lang));

    const checks = [
      [
        FixHome,
        [
          s.fix.fraudShortcut.saveDetails,
          s.fix.findRightDoor,
          s.fix.myCasesButton,
        ],
      ],
      [FindHome, [s.find.moneyButton, s.find.medicineButton]],
      [SettingsScreen, [s.settings.deleteButton, s.common.back]],
    ];
    for (const [El, titles] of checks) {
      const v = await render(
        <Tree>
          <El />
        </Tree>
      );
      await screen.findByTestId('providers-ready');
      for (const title of titles) {
        const nodes = screen.getAllByText(title);
        expect(nodes.length).toBeGreaterThanOrEqual(1);
        for (const node of nodes) {
          expect(node.props.children).toBe(title);
          expect(node.props.numberOfLines).toBeUndefined();
        }
      }
      await v.unmount();
    }

    const ref = { current: null };
    const vm = await render(
      <Tree ctxRef={ref}>
        <MoneyRadar />
      </Tree>
    );
    await screen.findByTestId('providers-ready');
    await act(async () => {
      mockParams.personId = ref.current.people.addPerson('Maa', 'parent');
    });
    const rmNode = screen.getByText(s.find.money.removeButton);
    expect(rmNode.props.children).toBe(s.find.money.removeButton);
    expect(rmNode.props.numberOfLines).toBeUndefined();
    await vm.unmount();
    delete mockParams.personId;
  }
});
