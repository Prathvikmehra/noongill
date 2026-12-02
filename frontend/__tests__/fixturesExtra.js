// This file defines builders plus WEIRD and LARGE datasets for test suites.
// Re-exported by __tests__/fixtures.js with zero circular imports so every file stays <=120 lines.
// Used across crawl.test.jsx and largeLists.test.jsx.

export const me = { id: 'me', name: 'Me', relation: 'me' };
export const mkCase = (id, issue, company, amount, extra) => ({
  id,
  issue,
  company,
  amount,
  reference: `R-${id}`,
  incidentDate: '2026-11-10',
  fraudWhen: '',
  note: '',
  createdOn: '2026-11-12',
  createdAtMs: 1700000000000,
  evidence: {},
  photos: [],
  resolvedOn: '',
  recovered: '',
  ...extra,
});
export const mkMed = (id, personId, name, bp, gp, extra) => ({
  id,
  personId,
  name,
  brandPrice: bp,
  genericPrice: gp,
  strips: '1',
  refillEvery: '30',
  lastRefill: '2026-11-20',
  note: '',
  ...extra,
});
export const mkPar = (id, ph, pId, mId) => ({
  id,
  caseId: id,
  photoId: ph,
  placeId: 'udgam',
  personId: pId,
  medicineId: mId,
});

export const WEIRD = {
  cases: [
    {
      id: 'w-c1',
      issue: 'fraud',
      company: '😀'.repeat(60),
      amount: 'abc',
      reference: 'Ref "q" <tag>',
      incidentDate: '2026-02-31',
      fraudWhen: undefined,
      note: 'N'.repeat(5000),
      evidence: { 'no-label': true },
      photos: [
        {
          id: 'ph-miss',
          evidence: 'Order ID',
          file: 'evidence/w-c1/missing.jpg',
          addedOn: '2026-11-20',
        },
      ],
    },
    mkCase('w-c2', 'bank', 'EdgeBank', '1e9'),
  ],
  people: [me, { id: 'p-hi', name: 'दादाजी 🙏', relation: 'passed' }],
  money: {
    'p-hi': {
      udgam: {
        status: 'found',
        amount: 'bad-amt',
        note: 'bad amt',
        followUp: '',
      },
    },
  },
  medicines: [
    mkMed('w-m1', 'me', 'WeirdMed', null, null, { refillEvery: '0' }),
  ],
  params: mkPar('w-c1', 'ph-miss', 'p-hi', 'w-m1'),
};

export const LARGE = {
  cases: Array.from({ length: 300 }, (_, i) =>
    mkCase(
      `lg-c-${i}`,
      i % 2 ? 'bank' : 'refund',
      `Firm ${i}`,
      String(500 + i),
      i % 5 ? {} : { resolvedOn: '2026-11-20', recovered: '500' }
    )
  ),
  people: [
    me,
    ...Array.from({ length: 19 }, (_, i) => ({
      id: `lg-p-${i}`,
      name: `Member ${i}`,
      relation: 'other',
    })),
  ],
  money: {},
  medicines: Array.from({ length: 200 }, (_, i) =>
    mkMed(`lg-m-${i}`, 'me', `Drug ${i}`, '100', '20')
  ),
  params: mkPar('lg-c-0', '', 'me', 'lg-m-0'),
};
