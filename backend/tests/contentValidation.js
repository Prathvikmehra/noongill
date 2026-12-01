// Validation helpers for multilingual guide content in backend tests.
// Checks en, hi, and gu keys, plain fields, and prevents untranslated copies.
// Kept separate from api.test.js so each test file stays concise.

import assert from 'node:assert';

const LANGS = ['en', 'hi', 'gu'];

export function assertI18nText(val, path) {
  assert.ok(val && typeof val === 'object' && !Array.isArray(val), `${path} must be an object`);
  for (const lang of LANGS) {
    assert.strictEqual(typeof val[lang], 'string', `${path}.${lang} must be a string`);
    assert.ok(val[lang].trim().length > 0, `${path}.${lang} must be non-empty`);
  }
  assert.notStrictEqual(val.hi.trim(), val.en.trim(), `${path}.hi must not equal .en`);
  assert.notStrictEqual(val.gu.trim(), val.en.trim(), `${path}.gu must not equal .en`);
}

function assertI18nList(list, path) {
  assert.ok(Array.isArray(list) && list.length > 0, `${path} must be a non-empty array`);
  list.forEach((item, idx) => assertI18nText(item, `${path}[${idx}]`));
}

export function validateLadderI18n(l) {
  assert.strictEqual(typeof l.issue, 'string');
  assertI18nText(l.title, `ladders.${l.issue}.title`);
  assertI18nList(l.evidence, `ladders.${l.issue}.evidence`);
  for (const s of l.steps) {
    assert.strictEqual(typeof s.id, 'string');
    assert.strictEqual(typeof s.dayOffset, 'number');
    assert.strictEqual(typeof s.request, 'string');
    assertI18nText(s.who, `ladders.${s.id}.who`);
    assertI18nText(s.how, `ladders.${s.id}.how`);
  }
}

export function validatePlaceI18n(p, ending) {
  assert.strictEqual(typeof p.id, 'string');
  assert.strictEqual(typeof p.contactId, 'string');
  assert.strictEqual(typeof p.contentStatus, 'string');
  assertI18nText(p.name, `places.${p.id}.name`);
  assertI18nText(p.covers, `places.${p.id}.covers`);
  assertI18nList(p.keepReady, `places.${p.id}.keepReady`);
  assertI18nList(p.howToSearch, `places.${p.id}.howToSearch`);
  assertI18nList(p.howToClaim, `places.${p.id}.howToClaim`);
  assert.strictEqual(p.howToClaim[p.howToClaim.length - 1].en, ending);
}
