// This file builds phone call scripts in the active language using only entered user facts.
// It is pure JavaScript (no React Native imports) reading scripts templates via t() and helpers.
// It is used by CallScript.jsx and verified directly in Node across languages.

import { t } from '../data/strings.js';
import { isValidDate, showDate } from './dates.js';
import { parseAmount, showRupees } from './money.js';

function fill(template, vars) {
  let out = template;
  for (const [key, val] of Object.entries(vars)) {
    out = out.replace(`{${key}}`, val);
  }
  return out;
}

const ts = (key) => t(`scripts.${key}`);

export function buildScript(caseItem, step) {
  const scriptId = step && step.scriptId;
  if (!scriptId) return [];

  const c = caseItem || {};
  const parsedAmt = parseAmount(c.amount);
  const amount = parsedAmt !== null ? showRupees(parsedAmt) : '';
  const company = (c.company || '').trim();
  const reference = (c.reference || '').trim();
  const date = isValidDate(c.incidentDate) ? showDate(c.incidentDate) : '';

  if (scriptId === 'rbi14448') {
    const lines = [];
    if (company) lines.push(fill(ts('rbiComplaintAgainst'), { company }));
    if (date) lines.push(fill(ts('rbiIncidentDate'), { date }));
    lines.push(
      reference
        ? fill(ts('rbiStatusWithRef'), { reference })
        : ts('rbiStatusNoRef')
    );
    lines.push(ts('rbiGuideOmbudsman'));
    return lines;
  }

  if (scriptId === 'cyber1930' || scriptId === 'nch1915') {
    const isCyber = scriptId === 'cyber1930';
    const lines = [ts(isCyber ? 'cyber1930Opener' : 'nch1915Opener')];
    if (amount) lines.push(fill(ts('amountLine'), { amount }));
    if (company) {
      lines.push(
        fill(ts(isCyber ? 'cyberCompanyLine' : 'nchCompanyLine'), { company })
      );
    }
    if (reference) lines.push(fill(ts('referenceLine'), { reference }));
    if (date) lines.push(fill(ts('incidentDateLine'), { date }));
    if (!isCyber) lines.push(ts('nchLanguagePreference'));
    lines.push(ts(isCyber ? 'cyber1930Closer' : 'nch1915Closer'));
    return lines;
  }

  return [];
}
