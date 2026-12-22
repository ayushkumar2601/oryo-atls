/**
 * Project-scoped Forge KVS persistence layer for Oryo for Jira.
 * Every key is isolated by Jira projectKey so projects never mix memory.
 */

import { kvs } from '@forge/kvs';
import { randomUUID } from 'node:crypto';
import { sanitizeProjectKey } from './guard.js';

const MAX_RECORDS_PER_PROJECT = 200;

function findingsKey(projectKey) {
  return `oryo:findings:${sanitizeProjectKey(projectKey)}`;
}

function handoffsKey(projectKey) {
  return `oryo:handoffs:${sanitizeProjectKey(projectKey)}`;
}

export async function listFindings(projectKey) {
  const data = await kvs.get(findingsKey(projectKey));
  return Array.isArray(data) ? data : [];
}

export async function saveFinding(projectKey, finding) {
  const existing = await listFindings(projectKey);
  const record = {
    id: `f_${randomUUID().slice(0, 8)}`,
    issueKey: finding.issueKey,
    category: finding.category,
    title: finding.title,
    content: finding.content,
    evidence: finding.evidence || '',
    author: finding.author || 'jira-user',
    createdAt: new Date().toISOString(),
    superseded: false,
    correctionReason: null,
  };
  const updated = [record, ...existing].slice(0, MAX_RECORDS_PER_PROJECT);
  await kvs.set(findingsKey(projectKey), updated);
  return record;
}

export async function correctFinding(projectKey, { id, reason, replacementTitle, replacementContent }) {
  const existing = await listFindings(projectKey);
  let found = null;
  const updated = existing.map((item) => {
    if (item.id !== id) return item;
    found = {
      ...item,
      superseded: true,
      correctionReason: String(reason || 'Marked outdated / superseded').slice(0, 500),
      updatedAt: new Date().toISOString(),
    };
    return found;
  });

  if (!found) {
    throw new Error(`Finding ${id} not found in project ${sanitizeProjectKey(projectKey)}.`);
  }

  let nextList = updated;
  if (replacementTitle && replacementContent) {
    const replacement = {
      id: `f_${randomUUID().slice(0, 8)}`,
      issueKey: found.issueKey,
      category: found.category,
      title: String(replacementTitle).trim().slice(0, 180),
      content: String(replacementContent).trim().slice(0, 2000),
      evidence: `Supersedes ${found.id}: ${found.correctionReason}`,
      author: 'jira-user',
      createdAt: new Date().toISOString(),
      superseded: false,
      correctionReason: null,
    };
    nextList = [replacement, ...updated].slice(0, MAX_RECORDS_PER_PROJECT);
  }

  await kvs.set(findingsKey(projectKey), nextList);
  return found;
}

export async function listHandoffs(projectKey) {
  const data = await kvs.get(handoffsKey(projectKey));
  return Array.isArray(data) ? data : [];
}

export async function saveHandoff(projectKey, handoff) {
  const existing = await listHandoffs(projectKey);
  const record = {
    id: `h_${randomUUID().slice(0, 8)}`,
    issueKey: handoff.issueKey,
    done: handoff.done,
    next: handoff.next,
    broken: handoff.broken,
    author: handoff.author || 'jira-user',
    createdAt: new Date().toISOString(),
  };
  const updated = [record, ...existing].slice(0, MAX_RECORDS_PER_PROJECT);
  await kvs.set(handoffsKey(projectKey), updated);
  return record;
}

export async function seedSampleIncident(projectKey, issueKey = '') {
  const key = sanitizeProjectKey(projectKey);
  const targetIssue = issueKey || `${key}-1`;
  const existing = await listFindings(key);
  if (existing.some((item) => item.title.includes('Python round() breaks commercial half-up rebate math'))) {
    return { seeded: false, message: 'Sample incident memories are already loaded for this project.' };
  }

  const now = Date.now();
  const sampleFindings = [
    {
      id: 'f_sample_01',
      issueKey: targetIssue,
      category: 'successful_fix',
      title: 'Use Decimal ROUND_HALF_UP + SQLite BEGIN IMMEDIATE for refunds',
      content: 'Replaces float division and instance-level locks so both rounding accuracy and multi-worker overdraft prevention hold across separate processes.',
      evidence: 'pytest test_refunds.py -> 9 passed in 0.28s',
      author: 'oryo-demo',
      createdAt: new Date(now - 60_000).toISOString(),
      superseded: false,
      correctionReason: null,
    },
    {
      id: 'f_sample_02',
      issueKey: targetIssue,
      category: 'failed_attempt',
      title: 'In-process threading.Lock() still overdrafts across separate workers',
      content: 'A module/instance threading.Lock only serializes threads inside one Python process. Separate RefundProcessor instances race and overdraft merchant balances.',
      evidence: 'pytest test_separate_refund_workers_prevent_overdraft FAILED: assert 4 == 1',
      author: 'kiro-agent',
      createdAt: new Date(now - 120_000).toISOString(),
      superseded: false,
      correctionReason: null,
    },
    {
      id: 'f_sample_03',
      issueKey: targetIssue,
      category: 'failed_attempt',
      title: 'Python round() breaks commercial half-up rebate math',
      content: 'Standard round() uses banker rounding (round half to even): round(24.5) returns 24 instead of 25 paise.',
      evidence: 'pytest test_fee_rebate_uses_decimal_half_up FAILED: assert 24 == 25',
      author: 'kiro-agent',
      createdAt: new Date(now - 180_000).toISOString(),
      superseded: false,
      correctionReason: null,
    },
  ];

  const sampleHandoff = {
    id: 'h_sample_01',
    issueKey: targetIssue,
    done: [
      'Reproduced 3 failing refund tests (decimal rounding + 2 concurrency races)',
      'Confirmed Decimal ROUND_HALF_UP + BEGIN IMMEDIATE resolves all 9 checks',
    ],
    next: [
      'Review retry/idempotency tests under staging load',
      'Promote verified refund worker fix to main branch',
    ],
    broken: [
      'Do not revert to threading.Lock() or Python round() — both failed regression tests',
    ],
    author: 'kiro-agent',
    createdAt: new Date(now - 30_000).toISOString(),
  };

  await kvs.set(findingsKey(key), [...sampleFindings, ...existing].slice(0, MAX_RECORDS_PER_PROJECT));
  const handoffs = await listHandoffs(key);
  await kvs.set(handoffsKey(key), [sampleHandoff, ...handoffs].slice(0, MAX_RECORDS_PER_PROJECT));

  return { seeded: true, count: sampleFindings.length, handoffs: 1 };
}
