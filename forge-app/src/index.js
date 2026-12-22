import { makeResolver } from '@forge/resolver';
import api, { route } from '@forge/api';
import {
  UNTRUSTED_MEMORY_NOTICE,
  assertNoSecrets,
  findMatchingDeadEnds,
  sanitizeIssueKey,
  sanitizeProjectKey,
  searchFindings,
  validateFindingInput,
  validateHandoffInput,
} from './guard.js';
import {
  correctFinding,
  listFindings,
  listHandoffs,
  saveFinding,
  saveHandoff,
  seedSampleIncident,
} from './storage.js';
import { getGeniffySpace, isGeniffyConfigured, syncMemoryToGeniffy } from './geniffy.js';

async function fetchIssueSummary(issueKey) {
  if (!issueKey) return '';
  try {
    const res = await api.asUser().requestJira(route`/rest/api/3/issue/${issueKey}?fields=summary`);
    if (!res.ok) return '';
    const json = await res.json();
    return String(json?.fields?.summary || '');
  } catch {
    return '';
  }
}

export const handler = makeResolver({
  getIssueMemory: async (req) => {
    const projectKey = sanitizeProjectKey(
      req.payload?.projectKey || req.context?.extension?.project?.key || 'DEFAULT'
    );
    const issueKey = sanitizeIssueKey(
      req.payload?.issueKey || req.context?.extension?.issue?.key || ''
    );
    const query = String(req.payload?.query || '').trim();
    const issueSummary = await fetchIssueSummary(issueKey);

    const [allFindings, allHandoffs] = await Promise.all([
      listFindings(projectKey),
      listHandoffs(projectKey),
    ]);

    const findings = searchFindings(allFindings, query);
    const deadEndWarnings = findMatchingDeadEnds(allFindings, { issueKey, issueSummary });

    return {
      projectKey,
      issueKey,
      issueSummary,
      notice: UNTRUSTED_MEMORY_NOTICE,
      storageMode: isGeniffyConfigured()
        ? `Forge KVS + Geniffy (${getGeniffySpace(projectKey)})`
        : 'Forge KVS (zero-dependency)',
      counts: {
        total: allFindings.length,
        deadEnds: allFindings.filter((f) => f.category === 'failed_attempt' && !f.superseded).length,
        fixes: allFindings.filter((f) => f.category === 'successful_fix' && !f.superseded).length,
        handoffs: allHandoffs.length,
      },
      deadEndWarnings,
      findings,
      handoffs: allHandoffs,
    };
  },

  addFinding: async (req) => {
    const validated = validateFindingInput({
      ...req.payload,
      projectKey: req.payload?.projectKey || req.context?.extension?.project?.key,
      issueKey: req.payload?.issueKey || req.context?.extension?.issue?.key,
    });
    const author = req.context?.accountId || 'jira-user';
    const saved = await saveFinding(validated.projectKey, { ...validated, author });

    const sync = await syncMemoryToGeniffy({
      projectKey: validated.projectKey,
      label: validated.category,
      markdown: `[${validated.category}] (${validated.issueKey}) ${validated.title}\n\n${validated.content}\n\nEvidence: ${validated.evidence || 'none'}`,
    });

    return { ok: true, finding: saved, geniffySync: sync };
  },

  correctFinding: async (req) => {
    const projectKey = sanitizeProjectKey(
      req.payload?.projectKey || req.context?.extension?.project?.key
    );
    assertNoSecrets(req.payload?.reason, req.payload?.replacementTitle, req.payload?.replacementContent);
    const updated = await correctFinding(projectKey, req.payload || {});
    return { ok: true, finding: updated };
  },

  addHandoff: async (req) => {
    const validated = validateHandoffInput({
      ...req.payload,
      projectKey: req.payload?.projectKey || req.context?.extension?.project?.key,
      issueKey: req.payload?.issueKey || req.context?.extension?.issue?.key,
    });
    const author = req.context?.accountId || 'jira-user';
    const saved = await saveHandoff(validated.projectKey, { ...validated, author });

    const sync = await syncMemoryToGeniffy({
      projectKey: validated.projectKey,
      label: 'handoff',
      markdown: [
        `## HANDOFF (${validated.issueKey})`,
        `### DONE\n${validated.done.map((x) => `- ${x}`).join('\n') || '- None'}`,
        `### NEXT\n${validated.next.map((x) => `- ${x}`).join('\n') || '- None'}`,
        `### BROKEN\n${validated.broken.map((x) => `- ${x}`).join('\n') || '- None'}`,
      ].join('\n\n'),
    });

    return { ok: true, handoff: saved, geniffySync: sync };
  },

  seedDemo: async (req) => {
    const projectKey = sanitizeProjectKey(
      req.payload?.projectKey || req.context?.extension?.project?.key
    );
    const issueKey = sanitizeIssueKey(
      req.payload?.issueKey || req.context?.extension?.issue?.key
    );
    return seedSampleIncident(projectKey, issueKey);
  },
});

// Rovo Agent Actions
export async function searchMemoryAction(payload = {}) {
  const projectKey = sanitizeProjectKey(payload.projectKey);
  const query = String(payload.query || '').trim();
  const [findings, handoffs] = await Promise.all([
    listFindings(projectKey),
    listHandoffs(projectKey),
  ]);
  const matched = searchFindings(findings, query).slice(0, 15);
  return {
    notice: UNTRUSTED_MEMORY_NOTICE,
    projectKey,
    query,
    failedAttempts: matched.filter((f) => f.category === 'failed_attempt' && !f.superseded),
    verifiedFixes: matched.filter((f) => f.category === 'successful_fix' && !f.superseded),
    otherFindings: matched.filter(
      (f) => f.category !== 'failed_attempt' && f.category !== 'successful_fix'
    ),
    latestHandoffs: handoffs.slice(0, 3),
  };
}

export async function recordFindingAction(payload = {}) {
  const validated = validateFindingInput(payload);
  const saved = await saveFinding(validated.projectKey, { ...validated, author: 'rovo-agent' });
  const sync = await syncMemoryToGeniffy({
    projectKey: validated.projectKey,
    label: validated.category,
    markdown: `[${validated.category}] (${validated.issueKey}) ${validated.title}\n\n${validated.content}\n\nEvidence: ${validated.evidence || 'none'}`,
  });
  return { ok: true, finding: saved, geniffySync: sync };
}

export async function recordHandoffAction(payload = {}) {
  const validated = validateHandoffInput(payload);
  const saved = await saveHandoff(validated.projectKey, { ...validated, author: 'rovo-agent' });
  const sync = await syncMemoryToGeniffy({
    projectKey: validated.projectKey,
    label: 'handoff',
    markdown: [
      `## HANDOFF (${validated.issueKey})`,
      `### DONE\n${validated.done.map((x) => `- ${x}`).join('\n') || '- None'}`,
      `### NEXT\n${validated.next.map((x) => `- ${x}`).join('\n') || '- None'}`,
      `### BROKEN\n${validated.broken.map((x) => `- ${x}`).join('\n') || '- None'}`,
    ].join('\n\n'),
  });
  return { ok: true, handoff: saved, geniffySync: sync };
}
