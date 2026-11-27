// This file aggregates string modules across the application into one lookup helper.
// It imports sub-dictionaries from strings/ and exposes the t(path) lookup function.
// It is used across all frontend components and screens to display text.

import common from './strings/common';
import fix from './strings/fix';
import find from './strings/find';
import settings from './strings/settings';

const strings = {
  common,
  tabs: common.tabs,
  fix,
  find,
  money: find.money,
  medicine: find.medicine,
  settings,
  // Flat backwards compatibility aliases for existing screens
  newCase: fix.newCase,
  caseDetails: fix.caseDetails,
  myCases: fix.myCases,
};

// t looks up a nested string using a dot-separated path like 'fix.title'
export function t(path) {
  const keys = path.split('.');
  let current = strings;
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      return path; // Fallback to key path if string is missing
    }
  }
  return current;
}

export default strings;
