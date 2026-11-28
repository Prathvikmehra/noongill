// This file builds plain-English phone call scripts using only verified facts the user entered.
// It is pure JavaScript (no React Native imports) using templates from strings/scripts.js and helpers.
// It is used by CallScript.jsx and verified directly in Node.

import s from '../data/strings/scripts.js';
import { isValidDate, showDate } from './dates.js';
import { parseAmount, showRupees } from './money.js';

function fill(template, vars) {
  let out = template;
  for (const [key, val] of Object.entries(vars)) {
    out = out.replace(`{${key}}`, val);
  }
  return out;
}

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
    if (company) lines.push(fill(s.rbiComplaintAgainst, { company }));
    if (date) lines.push(fill(s.rbiIncidentDate, { date }));
    lines.push(
      reference ? fill(s.rbiStatusWithRef, { reference }) : s.rbiStatusNoRef
    );
    lines.push(s.rbiGuideOmbudsman);
    return lines;
  }

  if (scriptId === 'cyber1930' || scriptId === 'nch1915') {
    const isCyber = scriptId === 'cyber1930';
    const lines = [isCyber ? s.cyber1930Opener : s.nch1915Opener];
    if (amount) lines.push(fill(s.amountLine, { amount }));
    if (company) {
      lines.push(
        fill(isCyber ? s.cyberCompanyLine : s.nchCompanyLine, { company })
      );
    }
    if (reference) lines.push(fill(s.referenceLine, { reference }));
    if (date) lines.push(fill(s.incidentDateLine, { date }));
    if (lines.length === 1) {
      lines.push(s.generalFallback1, s.generalFallback2);
    }
    if (!isCyber) lines.push(s.nchLanguagePreference);
    lines.push(isCyber ? s.cyber1930Closer : s.nch1915Closer);
    return lines;
  }

  return [];
}
