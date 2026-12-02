// This file generates plain-English complaint drafts containing only facts entered by the user.
// It is pure JavaScript (no React Native imports) using templates from en/scripts.js and helpers.
// Formal letters stay in English because Indian portals accept English; used by DoNowCard.jsx.

import s from '../data/strings/en/scripts.js';
import { isValidDate, showDate } from './dates.js';
import { localize } from './localize.js';
import { parseAmount, showRupees } from './money.js';

function fill(template, vars) {
  let out = template;
  for (const [key, val] of Object.entries(vars)) {
    out = out.replace(`{${key}}`, val);
  }
  return out;
}

const CAP = {
  refund: 'Refund',
  fraud: 'Fraud',
  bank: 'Bank',
  insurance: 'Insurance',
};

function pickIntro(key, company, amount) {
  if (company && amount) return fill(s[`intro${key}Both`], { company, amount });
  if (company) return fill(s[`intro${key}Company`], { company });
  if (amount) return fill(s[`intro${key}Amount`], { amount });
  return s[`intro${key}Plain`];
}

export function buildDraft(caseItem, step, recipientName) {
  const c = caseItem || {};
  const key = CAP[c.issue] || 'Refund';
  const company = (c.company || '').trim();
  const parsedAmt = parseAmount(c.amount);
  const amount = parsedAmt !== null ? showRupees(parsedAmt) : '';
  const reference = (c.reference || '').trim();
  const note = (c.note || '').trim();
  const date = isValidDate(c.incidentDate) ? showDate(c.incidentDate) : '';

  const isCyberStep =
    step &&
    (step.contactId === 'cybercrime-1930' ||
      step.contactId === 'cybercrime-portal');
  const recipientText = localize(recipientName, 'en').trim();
  const recipient = isCyberStep
    ? s.cyberPortalRecipient
    : recipientText || localize(step?.who, 'en').trim();

  const parts = [];
  if (recipient) parts.push(fill(s.toLine, { recipient }));
  parts.push(
    company ? fill(s[`subject${key}Company`], { company }) : s[`subject${key}`]
  );
  parts.push('', s.salutation, '');

  const body = [pickIntro(key, company, amount)];
  if (date) body.push(fill(s.draftIncidentDate, { date }));
  parts.push(body.join(' '));

  if (c.issue === 'fraud' && company) {
    parts.push('', fill(s.counterparty, { company }));
  }
  if (reference) {
    parts.push('', fill(s[`ref${key}`], { reference }));
  }
  if (note) {
    parts.push('', s.detailsHeading, note);
  }
  const reqText = localize(step?.request, 'en').trim();
  if (reqText) {
    parts.push('', s.requestedActionHeading, reqText);
  }
  parts.push('', s.thankYou);
  return parts.join('\n');
}
