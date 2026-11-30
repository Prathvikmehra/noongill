// This helper checks key parity, non-empty strings, {placeholder} match, and duplicate values.
// It keeps scripts/check-strings.js under 120 lines while auditing en, hi, and gu bundles.
// Prints key counts per language plus every allow-listed identical value for transparent review.

const ALLOW_IDENTICAL = new Set([
  'common.appName',
  'fix.dateField.dayPlaceholder',
  'fix.dateField.monthPlaceholder',
  'fix.dateField.yearPlaceholder',
  'find.medicine.storeMapQuery',
  'settings.languageOptions.en',
  'settings.languageOptions.hi',
  'settings.languageOptions.gu',
  'scripts.toLine',
  'scripts.cyberPortalRecipient',
  'scripts.subjectRefund',
  'scripts.subjectRefundCompany',
  'scripts.subjectFraud',
  'scripts.subjectFraudCompany',
  'scripts.subjectBank',
  'scripts.subjectBankCompany',
  'scripts.subjectInsurance',
  'scripts.subjectInsuranceCompany',
  'scripts.salutation',
  'scripts.introRefundBoth',
  'scripts.introRefundCompany',
  'scripts.introRefundAmount',
  'scripts.introRefundPlain',
  'scripts.introFraudBoth',
  'scripts.introFraudCompany',
  'scripts.introFraudAmount',
  'scripts.introFraudPlain',
  'scripts.introBankBoth',
  'scripts.introBankCompany',
  'scripts.introBankAmount',
  'scripts.introBankPlain',
  'scripts.introInsuranceBoth',
  'scripts.introInsuranceCompany',
  'scripts.introInsuranceAmount',
  'scripts.introInsurancePlain',
  'scripts.draftIncidentDate',
  'scripts.counterparty',
  'scripts.refRefund',
  'scripts.refFraud',
  'scripts.refBank',
  'scripts.refInsurance',
  'scripts.detailsHeading',
  'scripts.requestedActionHeading',
  'scripts.thankYou',
]);

function flattenStrings(obj, prefix = '', out = {}) {
  for (const [key, val] of Object.entries(obj || {})) {
    const keyPath = prefix ? `${prefix}.${key}` : key;
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      flattenStrings(val, keyPath, out);
    } else {
      out[keyPath] = val;
    }
  }
  return out;
}

function placeholders(str) {
  return (String(str).match(/\{[a-zA-Z0-9_]+\}/g) || []).sort().join(',');
}

function checkTranslations(bundles) {
  const flat = {};
  const errors = [];
  const allowed = [];
  for (const lang of ['en', 'hi', 'gu']) {
    flat[lang] = flattenStrings(bundles[lang]);
    console.log(
      `Language "${lang}": ${Object.keys(flat[lang]).length} string keys.`
    );
  }
  const allKeys = new Set([
    ...Object.keys(flat.en),
    ...Object.keys(flat.hi),
    ...Object.keys(flat.gu),
  ]);
  for (const key of [...allKeys].sort()) {
    const enVal = flat.en[key];
    if (typeof enVal !== 'string' || !enVal.trim()) {
      errors.push(`Missing or empty in en: ${key}`);
      continue;
    }
    for (const lang of ['hi', 'gu']) {
      const val = flat[lang][key];
      if (typeof val !== 'string' || !val.trim()) {
        errors.push(`Missing or empty in ${lang}: ${key}`);
      } else if (placeholders(val) !== placeholders(enVal)) {
        errors.push(`Placeholder mismatch in ${lang} at ${key}`);
      } else if (val === enVal) {
        if (ALLOW_IDENTICAL.has(key)) allowed.push(`${lang}:${key}`);
        else errors.push(`Untranslated identical value in ${lang}: ${key}`);
      }
    }
  }
  if (allowed.length > 0) {
    console.log(
      `Allowed identical keys (${allowed.length}):`,
      allowed.join(', ')
    );
  }
  return errors;
}

module.exports = { checkTranslations };
