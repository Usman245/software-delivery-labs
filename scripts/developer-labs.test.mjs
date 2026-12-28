import test from 'node:test';
import assert from 'node:assert/strict';
import { runRescueChecks, brokenConfig, repairedConfig, runLeadWorkflow, leadSamples, approveDraft, validateExtraction } from '../src/lib/developer-labs.ts';

test('broken app fails each launch check', () => {
  assert.deepEqual(runRescueChecks(brokenConfig).map((check) => check.passed), [false, false, false]);
});
test('repaired app passes each launch check', () => {
  assert.deepEqual(runRescueChecks(repairedConfig).map((check) => check.passed), [true, true, true]);
});
test('repairs are independently verified', () => {
  assert.deepEqual(runRescueChecks({ ...brokenConfig, tenantScoping: true }).map((check) => check.passed), [true, false, false]);
});
test('qualified lead gets a draft requiring approval', () => {
  const result = runLeadWorkflow(leadSamples[0], []);
  assert.equal(result.status, 'Qualified');
  assert.ok(result.draft);
  assert.equal(approveDraft(result).queued, true);
});
test('later lead is routed to nurture', () => {
  assert.equal(runLeadWorkflow(leadSamples[1], []).status, 'Nurture');
});
test('incomplete, untrusted, and unconsented output cannot queue follow-up', () => {
  for (const sample of leadSamples.slice(2)) {
    const result = runLeadWorkflow(sample, []);
    assert.equal(result.status, 'Needs review');
    assert.equal(result.draft, null);
    assert.equal(approveDraft(result).queued, false);
  }
});
test('repeated event is detected without preparing another draft', () => {
  const first = runLeadWorkflow(leadSamples[0], []);
  const retry = runLeadWorkflow(leadSamples[0], first.nextSeenIds);
  assert.equal(retry.status, 'Duplicate');
  assert.equal(retry.draft, null);
  assert.deepEqual(retry.nextSeenIds, first.nextSeenIds);
});
test('unknown output and unsupported service are rejected', () => {
  assert.equal(validateExtraction(null), null);
  assert.equal(validateExtraction({ service: 'Unknown', goal: 'test', timing: 'now' }), null);
});
