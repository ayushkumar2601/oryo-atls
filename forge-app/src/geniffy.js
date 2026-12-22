/**
 * Optional server-side Geniffy REST mirror.
 * Enabled automatically when an admin sets GENIFFY_API_KEY via `forge variables set`.
 * If unset, Oryo for Jira operates 100% locally on Atlassian Forge KVS with zero external dependencies.
 */

export function isGeniffyConfigured() {
  return Boolean(process.env.GENIFFY_API_KEY && process.env.GENIFFY_API_KEY.trim().length > 0);
}

export function getGeniffySpace(projectKey) {
  return (process.env.GENIFFY_PROJECT_SPACE || `jira_${String(projectKey || 'default').toLowerCase()}`).trim();
}

export async function syncMemoryToGeniffy({ projectKey, markdown, label = 'oryo_jira' }) {
  if (!isGeniffyConfigured()) {
    return { synced: false, reason: 'GENIFFY_API_KEY not configured (using Forge KVS only).' };
  }

  const space = getGeniffySpace(projectKey);
  const baseUrl = (process.env.GENIFFY_BASE_URL || 'https://api.geniffy.com').replace(/\/$/, '');

  try {
    const response = await fetch(`${baseUrl}/v1/memories`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.GENIFFY_API_KEY.trim()}`,
        'X-Geniffy-Space': space,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        messages: [{ role: 'user', content: markdown }],
        labels: [label, `project:${projectKey}`],
      }),
    });

    if (!response.ok) {
      return { synced: false, reason: `Geniffy HTTP ${response.status}` };
    }

    const payload = await response.json().catch(() => ({}));
    return { synced: true, space, sourceId: payload.source_id || payload.id || null };
  } catch (err) {
    return { synced: false, reason: err instanceof Error ? err.message : 'Geniffy sync failed' };
  }
}
