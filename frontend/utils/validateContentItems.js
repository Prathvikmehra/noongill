// This file holds per-file schema validators for server contacts, ladders, places, and keywords.
// Pure JavaScript with no React Native imports; kept separate so validateContent.js stays <=120 lines.
// Used by utils/validateContent.js to check downloaded backend content before saving.

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const CONTACT_KEYS = [
  'id',
  'name',
  'phone',
  'website',
  'hours',
  'languages',
  'note',
  'verifiedOn',
  'verifiedAgainst',
];

export const isObj = (v) =>
  Boolean(v) && typeof v === 'object' && !Array.isArray(v);
export const isText = (v) => typeof v === 'string' && v.trim().length > 0;
export const isHttps = (v) => typeof v === 'string' && v.startsWith('https://');

export function checkContacts(items) {
  const seen = new Set();
  for (const c of items) {
    if (!isObj(c) || !isText(c.id) || !isText(c.name) || seen.has(c.id))
      return false;
    seen.add(c.id);
    if (!CONTACT_KEYS.every((k) => k in c)) return false;
    if (
      c.phone !== null &&
      (typeof c.phone !== 'string' || !/^\d+$/.test(c.phone))
    )
      return false;
    if (c.website !== null && !isHttps(c.website)) return false;
    if (
      c.verifiedOn !== null &&
      (!isText(c.verifiedOn) ||
        !DATE_RE.test(c.verifiedOn) ||
        !isHttps(c.verifiedAgainst))
    ) {
      return false;
    }
  }
  return true;
}

export function checkLadders(items, contactIds, isI18nText, isI18nList) {
  const seenIssues = new Set();
  for (const l of items) {
    if (!isObj(l) || !isText(l.issue) || seenIssues.has(l.issue)) return false;
    seenIssues.add(l.issue);
    if (
      !isI18nText(l.title) ||
      !isI18nList(l.evidence) ||
      !Array.isArray(l.steps)
    )
      return false;
    const stepIds = new Set();
    for (const s of l.steps) {
      if (!isObj(s) || !isText(s.id) || stepIds.has(s.id)) return false;
      stepIds.add(s.id);
      if (typeof s.dayOffset !== 'number' || !Number.isFinite(s.dayOffset))
        return false;
      if (!isI18nText(s.who) || !isI18nText(s.how) || !isI18nText(s.request))
        return false;
      if (
        s.contactId != null &&
        (!isText(s.contactId) || (contactIds && !contactIds.has(s.contactId)))
      )
        return false;
    }
  }
  return true;
}

export function checkPlaces(data, contactIds, isI18nText, isI18nList) {
  if (
    'safetyTip' in data &&
    data.safetyTip != null &&
    !isI18nText(data.safetyTip)
  )
    return false;
  const seen = new Set();
  for (const p of data.items) {
    if (!isObj(p) || !isText(p.id) || seen.has(p.id)) return false;
    seen.add(p.id);
    if (!isText(p.contactId) || (contactIds && !contactIds.has(p.contactId)))
      return false;
    if (!isI18nText(p.name) || !isI18nText(p.covers)) return false;
    if (
      !isI18nList(p.keepReady) ||
      !isI18nList(p.howToSearch) ||
      !isI18nList(p.howToClaim)
    )
      return false;
  }
  return true;
}

export function checkKeywords(items) {
  return items.every(
    (k) =>
      isObj(k) &&
      isText(k.issue) &&
      Array.isArray(k.words) &&
      k.words.every(isText)
  );
}
