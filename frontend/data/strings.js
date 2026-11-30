// This file merges English, Hindi, and Gujarati string bundles and exposes t(path).
// LanguageContext sets activeLanguage here; if a key is missing in hi/gu it warns and uses English.
// Keeping one lookup function lets screens stay simple while switching languages on remount.

import { logWarn } from '../utils/log.js';
import enCommon from './strings/en/common.js';
import enFix from './strings/en/fix.js';
import enCaseDetails from './strings/en/caseDetails.js';
import enFind from './strings/en/find.js';
import enMedicine from './strings/en/medicine.js';
import enSettings from './strings/en/settings.js';
import enScripts from './strings/en/scripts.js';
import enReminders from './strings/en/reminders.js';
import hiCommon from './strings/hi/common.js';
import hiFix from './strings/hi/fix.js';
import hiCaseDetails from './strings/hi/caseDetails.js';
import hiFind from './strings/hi/find.js';
import hiMedicine from './strings/hi/medicine.js';
import hiSettings from './strings/hi/settings.js';
import hiScripts from './strings/hi/scripts.js';
import hiReminders from './strings/hi/reminders.js';
import guCommon from './strings/gu/common.js';
import guFix from './strings/gu/fix.js';
import guCaseDetails from './strings/gu/caseDetails.js';
import guFind from './strings/gu/find.js';
import guMedicine from './strings/gu/medicine.js';
import guSettings from './strings/gu/settings.js';
import guScripts from './strings/gu/scripts.js';
import guReminders from './strings/gu/reminders.js';

function pack(
  common,
  fix,
  caseDetails,
  find,
  medicine,
  settings,
  scripts,
  reminders
) {
  return {
    common,
    fix: { ...fix, caseDetails },
    find: { ...find, ...medicine },
    settings,
    scripts,
    reminders,
  };
}

export const bundles = {
  en: pack(
    enCommon,
    enFix,
    enCaseDetails,
    enFind,
    enMedicine,
    enSettings,
    enScripts,
    enReminders
  ),
  hi: pack(
    hiCommon,
    hiFix,
    hiCaseDetails,
    hiFind,
    hiMedicine,
    hiSettings,
    hiScripts,
    hiReminders
  ),
  gu: pack(
    guCommon,
    guFix,
    guCaseDetails,
    guFind,
    guMedicine,
    guSettings,
    guScripts,
    guReminders
  ),
};

export const LANGUAGES = ['en', 'hi', 'gu'];
let activeLanguage = 'en';

export function setAppLanguage(lang) {
  activeLanguage = LANGUAGES.includes(lang) ? lang : 'en';
  return activeLanguage;
}
export function getAppLanguage() {
  return activeLanguage;
}
function lookup(bundle, path) {
  let current = bundle;
  for (const key of path.split('.')) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else return undefined;
  }
  return typeof current === 'string' ? current : undefined;
}

// Look up a dot path in the active language, falling back to English before warning cleanly.
export function t(path) {
  const val = lookup(bundles[activeLanguage], path);
  if (val !== undefined) return val;
  if (activeLanguage !== 'en') {
    const enVal = lookup(bundles.en, path);
    if (enVal !== undefined) {
      logWarn(`Missing ${activeLanguage} translation: ${path}`);
      return enVal;
    }
  }
  logWarn(`Missing string: ${path}`);
  return path;
}

export default bundles.en;
