// This file validates public content JSON received from the server before using or saving it.
// Pure JavaScript with no React Native imports; delegates per-file checks to validateContentItems.js.
// Used by utils/content.js so broken or unsafe server payloads fall back safely.

// Examples:
// validateContent('contacts', { version: 1, items: [] }).ok -> true
// validateContent('contacts', { version: 1, items: 'bad' }).ok -> false
// isI18nText({ en: 'Bank', hi: 'बैंक' }) -> true; isI18nText(123) -> false

import {
  checkContacts,
  checkKeywords,
  checkLadders,
  checkPlaces,
  isObj,
  isText,
} from './validateContentItems';

const LANGS = new Set(['en', 'hi', 'gu']);

export function isI18nText(val) {
  if (typeof val === 'string') return val.trim().length > 0;
  if (!isObj(val) || !isText(val.en)) return false;
  return Object.entries(val).every(
    ([k, v]) => LANGS.has(k) && typeof v === 'string'
  );
}

const isI18nList = (list) =>
  Array.isArray(list) && list.length > 0 && list.every(isI18nText);

export function validateContent(name, data, contactIds) {
  if (
    !isObj(data) ||
    typeof data.version !== 'number' ||
    !Number.isFinite(data.version) ||
    !Array.isArray(data.items)
  ) {
    return { ok: false };
  }
  const ids = contactIds instanceof Set ? contactIds : null;
  let ok = false;
  if (name === 'contacts') ok = checkContacts(data.items);
  else if (name === 'ladders')
    ok = checkLadders(data.items, ids, isI18nText, isI18nList);
  else if (name === 'places')
    ok = checkPlaces(data, ids, isI18nText, isI18nList);
  else if (name === 'keywords') ok = checkKeywords(data.items);
  return { ok };
}
