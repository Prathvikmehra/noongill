// This file verifies Hindi guide content across Fix, Case, Evidence, Place, Reminders, and Drafts.
// It renders real screens with AsyncStorage-seeded Hindi language and checks English draft invariance.
// Run with "npm test" in frontend/ alongside the other language and screen suites.

import React from 'react';
import { act, render, screen } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Tree } from '../utils/testTree';
import laddersData from '../data/content/ladders.json';
import placesData from '../data/content/places.json';
import FixHome from '../app/(tabs)/fix/index';
import CaseScreen from '../app/(tabs)/fix/case';
import PlaceScreen from '../app/(tabs)/find/place';
import { planReminders } from '../utils/reminderPlan';
import { buildDraft } from '../utils/draft';

const mockParams = {};
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn() },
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
jest.setTimeout(30000);

async function mount(ui) {
  await render(<Tree>{ui}</Tree>);
  await screen.findByTestId('providers-ready');
  await act(async () => {});
}

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
  await AsyncStorage.setItem('language', JSON.stringify('hi'));
  mockParams.id = undefined;
  mockParams.placeId = undefined;
  mockParams.personId = undefined;
});

test('Hindi FixHome shows Hindi ladder titles and no English names', async () => {
  await mount(<FixHome />);
  for (const l of laddersData.items) {
    expect(screen.getAllByText(l.title.hi).length).toBeGreaterThan(0);
    expect(screen.queryByText(l.title.en)).toBeNull();
  }
});

test('Hindi Case screen shows Hindi step, Hindi evidence, and keeps English-ticked evidence', async () => {
  const c = {
    id: 'c1',
    issue: 'refund',
    company: 'Shop',
    amount: '500',
    createdOn: '2026-11-20',
    evidence: { 'Order ID': true },
  };
  await AsyncStorage.setItem('cases', JSON.stringify([c]));
  mockParams.id = 'c1';
  await mount(<CaseScreen />);
  const refund = laddersData.items.find((l) => l.issue === 'refund');
  expect(screen.getAllByText(refund.steps[1].who.hi).length).toBeGreaterThan(0);
  expect(screen.getAllByText(refund.evidence[0].hi).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/1 में से 4/).length).toBeGreaterThan(0);
});

test('Hindi Place screen shows Hindi guide text', async () => {
  mockParams.placeId = 'udgam';
  mockParams.personId = 'me';
  await mount(<PlaceScreen />);
  const udgam = placesData.items.find((p) => p.id === 'udgam');
  expect(screen.getAllByText(udgam.name.hi).length).toBeGreaterThan(0);
  expect(screen.getAllByText(udgam.covers.hi).length).toBeGreaterThan(0);
  expect(
    screen.getAllByText(`- ${udgam.keepReady[0].hi}`).length
  ).toBeGreaterThan(0);
});

test('planReminders with lang hi uses Hindi step/place text, while buildDraft stays English', () => {
  const refund = laddersData.items.find((l) => l.issue === 'refund');
  const udgam = placesData.items.find((p) => p.id === 'udgam');
  const plan = planReminders({
    cases: [
      { id: 'c1', issue: 'refund', company: 'Shop', createdOn: '2026-11-27' },
    ],
    medicines: [],
    records: { me: { udgam: { followUp: '2026-12-05' } } },
    ladders: laddersData.items,
    places: placesData.items,
    today: '2026-11-28',
    now: new Date(2026, 10, 28, 8, 0, 0, 0),
    t: (k) => (k === 'reminders.moneyTitle' ? '{place}' : k),
    lang: 'hi',
  });
  expect(plan.find((p) => p.id === 'case-c1-refund-step-7').body).toContain(
    refund.steps[1].who.hi
  );
  expect(plan.find((p) => p.id === 'money-me-udgam').title).toContain(
    udgam.name.hi
  );

  const draft = buildDraft(
    { issue: 'refund', company: 'Shop', amount: '500' },
    refund.steps[0]
  );
  expect(draft).toContain(`To: ${refund.steps[0].who.en}`);
  expect(draft).toContain(refund.steps[0].request);
});
