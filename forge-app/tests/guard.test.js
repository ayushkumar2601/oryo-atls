import assert from 'node:assert/strict';
import test from 'node:test';
import {
  assertNoSecrets,
  findMatchingDeadEnds,
  searchFindings,
  validateFindingInput,
  validateHandoffInput,
} from '../src/guard.js';

test('assertNoSecrets blocks leaked keys and DB URIs', () => {
  assert.throws(() => assertNoSecrets('gnf_live_1234567890abcdef'), /Geniffy API key/);
  assert.throws(() => assertNoSecrets('sk-proj-1234567890abcdefghij'), /OpenAI\/Anthropic/);
  assert.throws(() => assertNoSecrets('AKIAIOSFODNN7EXAMPLE'), /AWS access key/);
  assert.throws(
    () => assertNoSecrets('postgresql+psycopg://user:secret@localhost:5432/db'),
    /Database URI/
  );
  assert.doesNotThrow(() => assertNoSecrets('pytest test_refunds.py -> 9 passed in 0.28s'));
});

test('validateFindingInput normalizes and validates required fields', () => {
  const result = validateFindingInput({
    projectKey: 'pay',
    issueKey: 'pay-12',
    category: 'failed_attempt',
    title: 'round() fails half-up math',
    content: 'round(24.5) returned 24 instead of 25.',
    evidence: 'AssertionError: 24 == 25',
  });
  assert.equal(result.projectKey, 'PAY');
  assert.equal(result.issueKey, 'PAY-12');
  assert.equal(result.category, 'failed_attempt');

  assert.throws(() =>
    validateFindingInput({
      projectKey: 'PAY',
      title: 'ok',
      content: 'valid content here',
    })
  );
});

test('validateHandoffInput parses semicolon and newline lists and rejects empty handoffs', () => {
  const h = validateHandoffInput({
    projectKey: 'pay',
    issueKey: 'pay-12',
    done: 'Fixed Decimal; Ran pytest',
    next: 'Deploy to staging\nRun smoke test',
    broken: '',
  });
  assert.deepEqual(h.done, ['Fixed Decimal', 'Ran pytest']);
  assert.deepEqual(h.next, ['Deploy to staging', 'Run smoke test']);
  assert.deepEqual(h.broken, []);

  assert.throws(() => validateHandoffInput({ projectKey: 'PAY', done: '', next: '', broken: '' }));
});

test('findMatchingDeadEnds and searchFindings match active dead ends and skip outdated ones', () => {
  const sample = [
    {
      id: '1',
      issueKey: 'PAY-1',
      category: 'failed_attempt',
      title: 'threading.Lock overdrafts separate refund workers',
      content: 'Instance lock only works inside one process.',
      superseded: false,
    },
    {
      id: '2',
      issueKey: 'PAY-2',
      category: 'failed_attempt',
      title: 'Old timeout tweak failed',
      content: 'Short idle timeout did not help.',
      superseded: true,
    },
    {
      id: '3',
      issueKey: 'PAY-1',
      category: 'successful_fix',
      title: 'SQLite BEGIN IMMEDIATE prevents overdraft',
      content: 'Atomic transaction serializes separate workers.',
      superseded: false,
    },
  ];

  const warnings = findMatchingDeadEnds(sample, {
    issueKey: 'PAY-99',
    issueSummary: 'Refund worker overdraft under load',
  });
  assert.equal(warnings.length, 1);
  assert.equal(warnings[0].id, '1');

  const hits = searchFindings(sample, 'BEGIN IMMEDIATE');
  assert.equal(hits.length, 1);
  assert.equal(hits[0].id, '3');
});
