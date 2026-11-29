// This file computes monthly medicine spending, savings, yearly difference, and refill countdowns.
// It uses only pure JS helpers from money.js and dates.js (no React Native imports).
// Used by MedicineScreen to summarize household medicine costs without inventing missing numbers.

import { parseAmount } from './money.js';
import { daysBetween, isValidDate } from './dates.js';

function parsePositive(val, defaultVal) {
  if (val === undefined || val === null || val === '') return defaultVal;
  const num = parseAmount(val);
  return num !== null && num > 0 ? num : null;
}

// Examples:
// monthlySpend({ brandPrice: '120', strips: '2' }) -> 240
// monthlySpend({ brandPrice: '', strips: '2' }) -> null
export function monthlySpend(med) {
  const brand = parseAmount(med?.brandPrice);
  const strips = parsePositive(med?.strips, 1);
  if (brand === null || strips === null) return null;
  return brand * strips;
}

// Examples:
// monthlySaving({ brandPrice: '120', genericPrice: '25', strips: '2' }) -> 190
// monthlySaving({ brandPrice: '50', genericPrice: '80', strips: '1' }) -> 0
// monthlySaving({ brandPrice: '120', genericPrice: '', strips: '1' }) -> null
export function monthlySaving(med) {
  const brand = parseAmount(med?.brandPrice);
  const generic = parseAmount(med?.genericPrice);
  const strips = parsePositive(med?.strips, 1);
  if (brand === null || generic === null || strips === null) return null;
  return Math.max(0, brand - generic) * strips;
}

// Examples:
// totals([{ brandPrice: '120', genericPrice: '20', strips: '1' }, { brandPrice: '100', genericPrice: '', strips: '1' }]) -> { spend: 220, saving: 100, yearlySaving: 1200 }
export function totals(list) {
  if (!Array.isArray(list)) return { spend: 0, saving: 0, yearlySaving: 0 };
  let spend = 0;
  let saving = 0;
  for (const med of list) {
    const s = monthlySpend(med);
    if (s !== null) spend += s;
    const sv = monthlySaving(med);
    if (sv !== null) saving += sv;
  }
  return { spend, saving, yearlySaving: saving * 12 };
}

// Examples:
// refillDueIn({ lastRefill: '2026-11-04', refillEvery: '30' }, '2026-11-29') -> 5
// refillDueIn({ lastRefill: '2026-10-27', refillEvery: '30' }, '2026-11-29') -> -3
// refillDueIn({ lastRefill: '', refillEvery: '30' }, '2026-11-29') -> null
export function refillDueIn(med, todayText) {
  if (!med?.lastRefill || !isValidDate(med.lastRefill)) return null;
  const every = parsePositive(med.refillEvery, 30);
  const elapsed = daysBetween(med.lastRefill, todayText);
  if (every === null || elapsed === null) return null;
  return every - elapsed;
}
