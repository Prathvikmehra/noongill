// This file checks whether data read from AsyncStorage matches the expected type and shape.
// Think of a shape check as a quick bouncer: a list key must hold objects, and a flag key must hold 'true'/'false'.
// Used by utils/storage.js so corrupt saved values never crash screens or silently overwrite themselves.

// Examples:
// isValidShape('cases', [{ id: '1' }]) -> true; isValidShape('cases', [null, 1]) -> false
// isValidShape('money', {}) -> true; isValidShape('money', []) -> false
// isValidShape('reminders', 'true', true) -> true; isValidShape('reminders', 'oops', true) -> false

export function isPlainObject(val) {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

const VALID_THEMES = ['system', 'light', 'dark'];
const VALID_LANGS = ['en', 'hi', 'gu'];

export function isValidShape(key, value, isRaw = false) {
  if (isRaw) {
    // 'reminders' and 'lock' are stored as plain text 'true' or 'false' rather than JSON.
    if (key === 'reminders' || key === 'lock') {
      return value === 'true' || value === 'false';
    }
    return typeof value === 'string';
  }
  if (key === 'cases' || key === 'medicines') {
    return Array.isArray(value) && value.every(isPlainObject);
  }
  if (key === 'people') {
    return (
      Array.isArray(value) &&
      value.length > 0 &&
      value.every((p) => isPlainObject(p) && typeof p.id === 'string')
    );
  }
  if (key === 'money') {
    return isPlainObject(value);
  }
  if (key === 'theme') {
    return VALID_THEMES.includes(value);
  }
  if (key === 'language') {
    return VALID_LANGS.includes(value);
  }
  if (key.startsWith('content_')) {
    return (
      isPlainObject(value) &&
      Array.isArray(value.items) &&
      value.items.every(isPlainObject)
    );
  }
  return value !== null && value !== undefined;
}
