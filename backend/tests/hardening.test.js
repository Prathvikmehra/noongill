// This file tests D12 backend hardening: x-powered-by removal, Cache-Control, JSON 404, and safe 500s.
// Uses node:test and node:assert with createApp(setupExtra) against an ephemeral localhost port.
// Run via "npm test" in backend/ alongside api.test.js.

import { test, describe, before, after } from 'node:test';
import assert from 'node:assert';
import { createApp } from '../server.js';

describe('Backend Hardening Tests (D12)', () => {
  let server;
  let baseUrl;
  let origEnv;

  before(async () => {
    origEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'development';
    const app = createApp((testApp) => {
      testApp.get('/test-boom', () => {
        throw new Error('Internal secret database error');
      });
    });
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        baseUrl = `http://127.0.0.1:${server.address().port}`;
        resolve();
      });
    });
  });

  after(async () => {
    process.env.NODE_ENV = origEnv;
    await new Promise((resolve) => server.close(resolve));
  });

  test('disables x-powered-by and sets Cache-Control headers on health and content', async () => {
    const health = await fetch(`${baseUrl}/api/health`);
    assert.strictEqual(health.status, 200);
    assert.strictEqual(health.headers.get('x-powered-by'), null);
    assert.strictEqual(health.headers.get('cache-control'), 'no-store');

    const content = await fetch(`${baseUrl}/api/content/contacts`);
    assert.strictEqual(content.status, 200);
    assert.strictEqual(content.headers.get('x-powered-by'), null);
    assert.strictEqual(content.headers.get('cache-control'), 'public, max-age=300');

    const unknown = await fetch(`${baseUrl}/no-such-route`);
    assert.strictEqual(unknown.status, 404);
    assert.strictEqual(unknown.headers.get('x-powered-by'), null);
    assert.deepStrictEqual(await unknown.json(), { error: 'Not Found' });
  });

  test('thrown route error returns 500 JSON with zero stack trace even outside production', async () => {
    const res = await fetch(`${baseUrl}/test-boom`);
    assert.strictEqual(res.status, 500);
    const bodyText = await res.text();
    assert.deepStrictEqual(JSON.parse(bodyText), { error: 'Something went wrong' });
    assert.strictEqual(bodyText.includes('at '), false);
    assert.strictEqual(bodyText.includes('server.js'), false);
    assert.strictEqual(bodyText.includes('secret'), false);
  });
});
