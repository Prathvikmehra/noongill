// This file tests D5 server content validation and fallback behavior in utils/content.js.
// Verifies valid content saves for offline reuse and 8 malformed server payloads fall back safely.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadContent } from '../utils/content';
import contactsJson from '../data/content/contacts.json';
import laddersJson from '../data/content/ladders.json';
import placesJson from '../data/content/places.json';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-network', () => ({
  getNetworkStateAsync: jest.fn(async () => ({ isConnected: true })),
}));
jest.setTimeout(30000);

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
  global.fetch = jest.fn();
});

test('D5: rejects 8 broken server content payloads, warns name only, and reuses valid copy offline', async () => {
  const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
  const badVariants = [
    ['contacts', { version: 2, items: 'not-list' }],
    ['contacts', { version: 2, items: [{ ...contactsJson.items[0], id: '' }] }],
    [
      'contacts',
      { version: 2, items: [contactsJson.items[0], contactsJson.items[0]] },
    ],
    [
      'contacts',
      { version: 2, items: [{ ...contactsJson.items[0], phone: '1915-abc' }] },
    ],
    [
      'contacts',
      {
        version: 2,
        items: [{ ...contactsJson.items[0], website: 'http://bad.in' }],
      },
    ],
    [
      'ladders',
      {
        version: 2,
        items: [
          {
            ...laddersJson.items[0],
            steps: [{ ...laddersJson.items[0].steps[0], request: '' }],
          },
        ],
      },
    ],
    [
      'places',
      {
        version: 2,
        items: [{ ...placesJson.items[0], contactId: 'missing-id' }],
      },
    ],
    [
      'places',
      { version: 2, items: [{ ...placesJson.items[0], name: 12345 }] },
    ],
  ];
  for (const [name, bad] of badVariants) {
    global.fetch.mockResolvedValueOnce({ ok: true, json: async () => bad });
    expect(
      (await loadContent(name, { apiUrl: 'http://test.local' })).source
    ).toBe('bundled');
    expect(warnSpy).toHaveBeenCalledWith(`Invalid server content: ${name}`);
  }
  global.fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({ ...contactsJson, version: 9 }),
  });
  expect(
    (await loadContent('contacts', { apiUrl: 'http://test.local' })).source
  ).toBe('network');
  const off = await loadContent('contacts', { apiUrl: '' });
  expect(off).toMatchObject({ source: 'cache', version: 9 });
  warnSpy.mockRestore();
});
