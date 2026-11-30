// This file provides plain helper functions for calendar date parsing, validation, and math.
// It uses only numerical Date constructor calls (never new Date(string)) to avoid timezone bugs.
// It is used by case forms, escalation trackers, and timeline calculations.

// Examples:
// todayText() -> '2026-11-27'
// isValidDate('2026-10-15') -> true; isValidDate('2026-02-31') -> false
// daysBetween('2026-10-01', '2026-10-15') -> 14; daysBetween('', '2026-10-15') -> null
// showDate('2026-10-15') -> '15 Oct 2026'
// addDays('2026-10-15', 5) -> '2026-10-20'

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function todayText() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseParts(text) {
  if (typeof text !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text.trim());
  if (!match) return null;
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
  };
}

export function isCalendarDate(text) {
  const parts = parseParts(text);
  if (!parts) return false;
  const { year, month, day } = parts;
  if (
    year < 1900 ||
    year > 2100 ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31
  ) {
    return false;
  }
  // Construct date from numbers to verify genuine calendar existence (e.g. leap years)
  const probe = new Date(year, month - 1, day);
  return (
    probe.getFullYear() === year &&
    probe.getMonth() === month - 1 &&
    probe.getDate() === day
  );
}

export function isValidDate(text) {
  if (!isCalendarDate(text)) return false;
  // Future dates are rejected for incident reporting
  return text <= todayText();
}

export function daysBetween(fromText, toText) {
  const from = parseParts(fromText);
  const to = parseParts(toText);
  if (!from || !to) return null;
  const utcFrom = Date.UTC(from.year, from.month - 1, from.day);
  const utcTo = Date.UTC(to.year, to.month - 1, to.day);
  const msDiff = utcTo - utcFrom;
  return Math.floor(msDiff / (1000 * 60 * 60 * 24));
}

export function showDate(text) {
  const parts = parseParts(text);
  if (!parts || parts.month < 1 || parts.month > 12) return '';
  return `${parts.day} ${MONTH_NAMES[parts.month - 1]} ${parts.year}`;
}

export function addDays(text, n) {
  const parts = parseParts(text);
  if (!parts) return '';
  const dt = new Date(parts.year, parts.month - 1, parts.day + Number(n));
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
