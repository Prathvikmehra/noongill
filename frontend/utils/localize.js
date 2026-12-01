// Plain helpers to pick the user's language from content objects.
// Pure JavaScript with no React Native imports so Node scripts can reuse it.
// Keeps saved English keys stable while showing Hindi or Gujarati text.

/**
 * Examples:
 * localize({ en: 'Bank', hi: 'बैंक', gu: 'બેંક' }, 'hi') -> 'बैंक'
 * localize({ en: 'Bank', hi: 'बैंक' }, 'gu') -> 'Bank'
 * localize('Plain text', 'hi') -> 'Plain text'
 * evidenceKey({ en: 'FIR copy', hi: 'एफआईआर कॉपी' }) -> 'FIR copy'
 */
export function localize(value, lang = 'en') {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.map((item) => localize(item, lang));
  if (typeof value === 'object') {
    const picked = value[lang];
    if (picked !== undefined && picked !== null && picked !== '') {
      return picked;
    }
    return value.en ?? '';
  }
  return String(value);
}

export function evidenceKey(label) {
  if (!label) return '';
  if (typeof label === 'string') return label;
  return label.en || '';
}
