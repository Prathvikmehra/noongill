// This file merges all string files into one nested object and exposes t(path).
// A dot path like 'fix.dateField.today' is the route through strings.fix.dateField.today.
// It is used by every screen and component so languages can be swapped in one place later.

import common from './strings/common.js';
import fix from './strings/fix.js';
import caseDetails from './strings/caseDetails.js';
import find from './strings/find.js';
import medicineStrings from './strings/medicine.js';
import settings from './strings/settings.js';
import scripts from './strings/scripts.js';

const strings = {
  common,
  fix: { ...fix, caseDetails },
  find: { ...find, ...medicineStrings },
  settings,
  scripts,
};

// Walk the nested objects by splitting path on '.' and warn loudly if a key is missing or not a string
export function t(path) {
  let current = strings;
  for (const key of path.split('.')) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      console.warn(`Missing string: ${path}`);
      return path;
    }
  }
  if (typeof current !== 'string') {
    console.warn(`Missing string: ${path}`);
    return path;
  }
  return current;
}

export default strings;
