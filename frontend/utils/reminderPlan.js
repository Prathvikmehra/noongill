// This file builds the pure list of upcoming 9:00 AM reminders from cases, medicines, and money.
// It has zero React Native imports, uses numerical Date construction only, and runs directly in Node.
// It is used by RemindersSync.jsx to schedule local phone notifications cleanly.

import { addDays, isCalendarDate, todayText } from './dates.js';
import { localize } from './localize.js';

// Examples:
// atNineAm('2026-12-07') -> Date(2026, 11, 7, 9, 0, 0, 0)
// atNineAm('2026-02-31') -> null; atNineAm('bad') -> null
export function atNineAm(text) {
  if (!isCalendarDate(text)) return null;
  const parts = text.trim().split('-');
  return new Date(
    Number(parts[0]),
    Number(parts[1]) - 1,
    Number(parts[2]),
    9,
    0,
    0,
    0
  );
}

function shorten(text, maxLen = 120) {
  const clean = String(text || '')
    .trim()
    .replace(/\s+/g, ' ');
  if (clean.length <= maxLen) return clean;
  const slice = clean.slice(0, maxLen - 3);
  const cut = slice.lastIndexOf(' ');
  const base = cut > 40 ? slice.slice(0, cut) : slice;
  return `${base}...`;
}

function planCases(cases, ladders, refToday, tr, lang, out) {
  for (const item of cases || []) {
    if (!item || item.resolvedOn || !isCalendarDate(item.createdOn)) continue;
    const ladder = (ladders || []).find((l) => l.issue === item.issue);
    const company = typeof item.company === 'string' ? item.company.trim() : '';
    const title = company
      ? tr('reminders.caseTitle').replace('{company}', company)
      : tr('reminders.caseTitlePlain');
    for (const step of ladder?.steps || []) {
      const stepDay = addDays(item.createdOn, step.dayOffset);
      if (!stepDay || stepDay <= refToday) continue;
      const date = atNineAm(stepDay);
      if (date) {
        out.push({
          id: `case-${item.id}-${step.id}`,
          date,
          title,
          body: shorten(
            `${localize(step.who, lang)}: ${localize(step.how, lang)}`
          ),
        });
      }
    }
  }
}

function planMedicines(medicines, refToday, tr, out) {
  for (const med of medicines || []) {
    const every = parseInt(med?.refillEvery, 10);
    if (!med || !isCalendarDate(med.lastRefill) || !every || every <= 0)
      continue;
    const dueDay = addDays(med.lastRefill, every);
    if (!dueDay || dueDay < refToday) continue;
    const date = atNineAm(dueDay);
    if (date) {
      out.push({
        id: `med-${med.id}`,
        date,
        title: tr('reminders.medicineTitle').replace('{name}', med.name),
        body: tr('reminders.medicineBody').replace('{name}', med.name),
      });
    }
  }
}

function planMoney(records, places, refToday, tr, lang, out) {
  for (const [personId, byPlace] of Object.entries(records || {})) {
    for (const [placeId, rec] of Object.entries(byPlace || {})) {
      if (!rec || !isCalendarDate(rec.followUp) || rec.followUp < refToday)
        continue;
      const date = atNineAm(rec.followUp);
      if (!date) continue;
      const found = (places || []).find((p) => p.id === placeId);
      const placeName = localize(found?.name, lang) || placeId;
      out.push({
        id: `money-${personId}-${placeId}`,
        date,
        title: tr('reminders.moneyTitle').replace('{place}', placeName),
        body: tr('reminders.moneyBody'),
      });
    }
  }
}

// Example: planReminders({ cases, now: new Date(2026, 10, 30, 15, 0) }) skips past times.
export function planReminders(opts) {
  const { cases, medicines, records, ladders, places, today, now, t, lang } =
    opts || {};
  const refNow =
    now instanceof Date && !Number.isNaN(now.getTime()) ? now : new Date();
  const refToday = isCalendarDate(today) ? today : todayText();
  const tr = typeof t === 'function' ? t : (k) => k;
  const language = lang || 'en';
  const out = [];
  planCases(cases, ladders, refToday, tr, language, out);
  planMedicines(medicines, refToday, tr, out);
  planMoney(records, places, refToday, tr, language, out);
  return out
    .filter((item) => item.date.getTime() > refNow.getTime())
    .sort((a, b) => a.date.getTime() - b.date.getTime());
}
