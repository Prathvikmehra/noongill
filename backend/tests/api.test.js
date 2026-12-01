// This file tests the backend API routes and validates all served public JSON content.
// It uses node:test, node:assert, and Node's native fetch against a local test server.
// It is run via "npm test" to verify health, routing security, and content validity.

import { test, describe, before, after } from 'node:test';
import assert from 'node:assert';
import app from '../server.js';
import { assertI18nText, validateLadderI18n, validatePlaceI18n } from './contentValidation.js';

describe('Dastak Backend API & Content Tests', () => {
  let server;
  let baseUrl;

  before(async () => {
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        baseUrl = `http://127.0.0.1:${server.address().port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  test('GET /api/health returns status ok', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.strictEqual(res.status, 200);
    assert.deepStrictEqual(await res.json(), { status: 'ok' });
  });

  test('GET /api/content/:name returns valid JSON for all allowed files', async () => {
    for (const name of ['contacts', 'ladders', 'places', 'keywords']) {
      const res = await fetch(`${baseUrl}/api/content/${name}`);
      assert.strictEqual(res.status, 200);
      const data = await res.json();
      assert.strictEqual(typeof data.version, 'number');
      assert.ok(Array.isArray(data.items));
    }
  });

  test('GET /api/content/:name returns 404 for unknown name', async () => {
    const res = await fetch(`${baseUrl}/api/content/unknown`);
    assert.strictEqual(res.status, 404);
  });

  test('GET /api/content with path traversal attempt returns 404', async () => {
    const res = await fetch(`${baseUrl}/api/content/..%2Fpackage`);
    assert.strictEqual(res.status, 404);
  });

  test('POST, PUT, DELETE to routes are rejected with 404 or 405', async () => {
    for (const r of ['/api/health', '/api/content/contacts', '/unknown']) {
      for (const m of ['POST', 'PUT', 'DELETE']) {
        const res = await fetch(`${baseUrl}${r}`, { method: m });
        assert.ok(res.status === 404 || res.status === 405);
      }
    }
  });

  test('contacts.json items have valid schema and verification rules', async () => {
    const { items } = await (await fetch(`${baseUrl}/api/content/contacts`)).json();
    const ids = new Set();
    const fields = ['id', 'name', 'phone', 'website', 'hours', 'languages', 'note', 'verifiedOn', 'verifiedAgainst'];
    for (const c of items) {
      fields.forEach((f) => assert.ok(f in c, `Missing field ${f} in ${c.id}`));
      assert.ok(!ids.has(c.id), `Duplicate contact id ${c.id}`);
      ids.add(c.id);
      if (c.phone !== null) assert.match(c.phone, /^\d+$/, `Phone ${c.phone} must be digits only`);
      if (c.website !== null) assert.ok(c.website.startsWith('https://'), `Website must be https`);
      if (c.verifiedOn !== null) {
        assert.match(c.verifiedOn, /^\d{4}-\d{2}-\d{2}$/, `verifiedOn must be YYYY-MM-DD`);
        assert.ok(c.verifiedAgainst && c.verifiedAgainst.startsWith('https://'), `verifiedAgainst must be https`);
      }
    }
  });

  test('ladders.json has 4 issues, valid steps, scriptIds, and valid contactIds', async () => {
    const contacts = (await (await fetch(`${baseUrl}/api/content/contacts`)).json()).items;
    const contactIds = new Set(contacts.map((c) => c.id));
    const ladders = await (await fetch(`${baseUrl}/api/content/ladders`)).json();
    assert.ok(ladders.translationStatus, 'Missing ladders translationStatus');
    const issues = new Set(ladders.items.map((l) => l.issue));
    ['refund', 'fraud', 'bank', 'insurance'].forEach((i) => assert.ok(issues.has(i), `Missing ladder ${i}`));
    const allowedScripts = new Set(['cyber1930', 'nch1915', 'rbi14448']);
    for (const l of ladders.items) {
      validateLadderI18n(l);
      for (const s of l.steps) {
        if (s.contactId !== null) assert.ok(contactIds.has(s.contactId), `Unknown contactId ${s.contactId}`);
        if (s.scriptId !== null) assert.ok(allowedScripts.has(s.scriptId), `Invalid scriptId ${s.scriptId}`);
      }
    }
    assertI18nText(ladders.items[0].title, 'sample');
  });

  test('places.json and keywords.json validate required constraints', async () => {
    const contacts = await (await fetch(`${baseUrl}/api/content/contacts`)).json();
    assert.ok(contacts.translationStatus, 'Missing contacts translationStatus');
    const contactIds = new Set(contacts.items.map((c) => c.id));
    const places = await (await fetch(`${baseUrl}/api/content/places`)).json();
    const ending = 'If the official site says something different, follow the official site.';
    assert.ok(places.translationStatus, 'Missing places translationStatus');
    assertI18nText(places.safetyTip, 'places.safetyTip');
    for (const p of places.items) {
      assert.ok(contactIds.has(p.contactId), `Unknown place contactId ${p.contactId}`);
      validatePlaceI18n(p, ending);
    }
    const keywords = await (await fetch(`${baseUrl}/api/content/keywords`)).json();
    const kwIssues = new Set(keywords.items.map((k) => k.issue));
    ['refund', 'fraud', 'bank', 'insurance'].forEach((i) => assert.ok(kwIssues.has(i), `Missing kw issue ${i}`));
  });
});
