// This file tests the backend API routes using Node.js built-in test runner.
// It uses node:test, node:assert, and Node's native fetch against a local test server.
// It is run via "npm test" to verify health, content allow-lists, and method restrictions.

import { test, describe, before, after } from 'node:test';
import assert from 'node:assert';
import app from '../server.js';

describe('Dastak Backend API Tests', () => {
  let server;
  let baseUrl;

  before(async () => {
    // Start server on an ephemeral random port assigned by the OS
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        const port = server.address().port;
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    // Gracefully shut down the test server
    await new Promise((resolve) => server.close(resolve));
  });

  test('GET /api/health returns status ok', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.deepStrictEqual(data, { status: 'ok' });
  });

  test('GET /api/content/:name returns valid JSON for all allowed files', async () => {
    const allowed = ['contacts', 'ladders', 'places', 'keywords'];
    for (const name of allowed) {
      const res = await fetch(`${baseUrl}/api/content/${name}`);
      assert.strictEqual(res.status, 200, `Expected 200 for ${name}`);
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
    const routes = ['/api/health', '/api/content/contacts', '/unknown-route'];
    const methods = ['POST', 'PUT', 'DELETE'];

    for (const route of routes) {
      for (const method of methods) {
        const res = await fetch(`${baseUrl}${route}`, { method });
        assert.ok(
          res.status === 404 || res.status === 405,
          `Expected 404 or 405 for ${method} ${route}, got ${res.status}`
        );
      }
    }
  });
});
