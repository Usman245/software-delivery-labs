import test from 'node:test';
import assert from 'node:assert/strict';
import { brokenBoltConfig, repairedBoltConfig, resolvePublicApi, runBoltChecks, serveApi, servePage } from '../src/lib/bolt-deployment.ts';

test('the three reproducible deployment faults produce diagnostic output', () => {
  const checks = runBoltChecks(brokenBoltConfig);
  assert.deepEqual(checks.map(check => check.passed), [false, false, false]);
  assert.match(checks[0].trace, /Missing VITE_PUBLIC_API_URL/);
  assert.match(checks[1].trace, /HTTP 404/);
  assert.match(checks[2].trace, /text\/html[\s\S]*SyntaxError/);
});

test('the corrected deployment passes the same three checks', () => {
  assert.deepEqual(runBoltChecks(repairedBoltConfig).map(check => check.passed), [true, true, true]);
});

test('each repair is independent', () => {
  for (const key of Object.keys(brokenBoltConfig)) {
    const checks = runBoltChecks({ ...brokenBoltConfig, [key]: true });
    assert.deepEqual(checks.filter(check => check.passed).map(check => check.id), [key]);
  }
});

test('missing config fails early, instead of silently making a bad request', () => {
  assert.throws(() => resolvePublicApi(undefined), /Missing VITE_PUBLIC_API_URL/);
  assert.equal(resolvePublicApi('https://api.example.test'), 'https://api.example.test');
});

test('SPA routing does not make missing assets or API paths successful', () => {
  assert.equal(servePage('/dashboard', false).status, 404);
  assert.equal(servePage('/dashboard', true).status, 200);
  assert.equal(servePage('/assets/missing.js', true).status, 404);
  assert.equal(servePage('/api/missing', true).status, 404);
});

test('a successful HTTP status can still contain the wrong response type', () => {
  const wrong = serveApi('/projects');
  assert.equal(wrong.status, 200);
  assert.equal(wrong.contentType, 'text/html');
  assert.throws(() => JSON.parse(wrong.body), SyntaxError);
  const right = serveApi('/api/projects');
  assert.equal(right.contentType, 'application/json');
  assert.deepEqual(JSON.parse(right.body), { projects: [{ id: 'demo-1' }] });
});
