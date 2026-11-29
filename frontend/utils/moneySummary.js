// This file calculates unclaimed money tracker totals for one person across all places.
// It uses only plain JavaScript and parseAmount from utils/money.js (no React Native imports).
// It is used by the Find home screen to display checked, found, and received summaries.

// Examples:
// summarize({}, 'me', ['udgam', 'epfo']) -> { checked: 0, total: 2, located: 0, received: 0 }
// summarize({ me: { udgam: { status: 'found', amount: '1,50,000' }, epfo: { status: 'received', amount: '20,000' } } }, 'me', ['udgam', 'epfo']) -> { checked: 2, total: 2, located: 170000, received: 20000 }
// summarize({ me: { udgam: { status: 'found', amount: 'unknown' } } }, 'me', ['udgam']) -> { checked: 1, total: 1, located: 0, received: 0 }

import { parseAmount } from './money.js';

const LOCATED_STATUSES = ['found', 'claimStarted', 'received'];

export function summarize(records, personId, placeIds) {
  const list = Array.isArray(placeIds) ? placeIds : [];
  const personRecords =
    records && personId && records[personId] ? records[personId] : {};

  let checked = 0;
  let located = 0;
  let received = 0;

  for (const placeId of list) {
    const entry = personRecords[placeId];
    const status = entry && entry.status ? entry.status : 'notChecked';
    if (status !== 'notChecked') checked += 1;

    const amt = entry ? parseAmount(entry.amount) : null;
    const safeAmt = amt !== null ? amt : 0;
    if (LOCATED_STATUSES.includes(status)) located += safeAmt;
    if (status === 'received') received += safeAmt;
  }

  return { checked, total: list.length, located, received };
}
