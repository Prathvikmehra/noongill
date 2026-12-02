// This file defines EMPTY and NORMAL test datasets plus seedDataset and re-exports WEIRD/LARGE.
// Imports shared builders from fixturesExtra.js cleanly so there is no circular import.
// Used by crawl.test.jsx, largeLists.test.jsx, storageRobustness.test.jsx, and lockAndSwitch.test.jsx.

import { LARGE, me, mkCase, mkMed, mkPar, WEIRD } from './fixturesExtra';

export const EMPTY = {
  cases: [],
  people: [me],
  money: {},
  medicines: [],
  params: mkPar('c1', 'p1', 'me', ''),
};

export const NORMAL = {
  cases: [
    mkCase('n-c1', 'refund', 'ShopMart Pvt', '1500', {
      evidence: { 'Order ID': true },
      photos: [
        {
          id: 'ph-1',
          evidence: 'Order ID',
          file: 'evidence/n-c1/1.jpg',
          addedOn: '2026-11-15',
        },
      ],
    }),
    mkCase('n-c2', 'fraud', 'FakeCallerCo', '9000', {
      fraudWhen: 'hour',
      note: 'Secret fraud note',
      createdOn: '2026-11-29',
      createdAtMs: Date.now(),
    }),
    mkCase('n-c3', 'bank', 'Janata Bank', '2500', {
      resolvedOn: '2026-11-01',
      recovered: '2500',
    }),
  ],
  people: [me, { id: 'p-dada', name: 'Dada Ji', relation: 'passed' }],
  money: {
    me: {
      udgam: {
        status: 'found',
        amount: '12000',
        note: 'Private bank note',
        followUp: '',
      },
    },
    'p-dada': {
      epfo: {
        status: 'claimStarted',
        amount: '40000',
        note: 'PF',
        followUp: '',
      },
    },
  },
  medicines: [
    mkMed('m1', 'me', 'Metformin 500mg', '120', '25', { strips: '2' }),
    mkMed('m2', 'p-dada', 'Amlodipine 5mg', '90', '18'),
    mkMed('m3', 'me', 'Atorvastatin 10mg', '140', '30'),
  ],
  params: mkPar('n-c1', 'ph-1', 'p-dada', 'm1'),
};

export { WEIRD, LARGE };

export async function seedDataset(AsyncStorage, ds, lang = 'en') {
  await AsyncStorage.clear();
  await AsyncStorage.setItem('language', JSON.stringify(lang));
  for (const k of ['cases', 'people', 'money', 'medicines']) {
    await AsyncStorage.setItem(k, JSON.stringify(ds[k]));
  }
}
