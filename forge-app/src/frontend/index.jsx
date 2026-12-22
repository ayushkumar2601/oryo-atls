import React, { useCallback, useEffect, useState } from 'react';
import ForgeReconciler, {
  Badge,
  Box,
  Button,
  ButtonGroup,
  CodeBlock,
  Form,
  FormSection,
  Heading,
  Inline,
  Label,
  Lozenge,
  SectionMessage,
  Select,
  Stack,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Text,
  TextArea,
  Textfield,
  useProductContext,
} from '@forge/react';
import { invoke } from '@forge/bridge';

const CATEGORY_OPTIONS = [
  { label: 'Failed Attempt (Dead End)', value: 'failed_attempt' },
  { label: 'Successful Fix', value: 'successful_fix' },
  { label: 'Architecture Decision', value: 'architecture_decision' },
  { label: 'Bug Discovery', value: 'bug_discovery' },
  { label: 'Technical Constraint', value: 'technical_constraint' },
  { label: 'Learning', value: 'learning' },
];

function categoryAppearance(category) {
  if (category === 'failed_attempt') return 'removed';
  if (category === 'successful_fix') return 'success';
  if (category === 'architecture_decision') return 'inprogress';
  if (category === 'bug_discovery') return 'moved';
  return 'default';
}

function categoryLabel(category) {
  return String(category || 'learning').replace(/_/g, ' ');
}

const App = () => {
  const context = useProductContext();
  const projectKey = context?.extension?.project?.key || 'DEFAULT';
  const issueKey = context?.extension?.issue?.key || '';

  const [state, setState] = useState(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  // Add finding form
  const [category, setCategory] = useState(CATEGORY_OPTIONS[0]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [evidence, setEvidence] = useState('');

  // Handoff form
  const [doneText, setDoneText] = useState('');
  const [nextText, setNextText] = useState('');
  const [brokenText, setBrokenText] = useState('');

  const loadMemory = useCallback(
    async (searchQuery = '') => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await invoke('getIssueMemory', {
          projectKey,
          issueKey,
          query: searchQuery,
        });
        setState(res);
      } catch (err) {
        setErrorMsg(err?.message || 'Failed to load Oryo project memory.');
      } finally {
        setLoading(false);
      }
    },
    [projectKey, issueKey]
  );

  useEffect(() => {
    if (context) {
      loadMemory('');
    }
  }, [context, loadMemory]);

  const handleSeedDemo = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const res = await invoke('seedDemo', { projectKey, issueKey });
      setStatusMsg(
        res.seeded
          ? `Loaded ${res.count} sample findings and ${res.handoffs} handoff for ${projectKey}.`
          : res.message
      );
      await loadMemory(query);
    } catch (err) {
      setErrorMsg(err?.message || 'Could not load sample incident.');
    }
  };

  const handleSearch = async () => {
    await loadMemory(query);
  };

  const handleAddFinding = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const res = await invoke('addFinding', {
        projectKey,
        issueKey,
        category: category?.value || 'failed_attempt',
        title,
        content,
        evidence,
      });
      setTitle('');
      setContent('');
      setEvidence('');
      setStatusMsg(
        res.geniffySync?.synced
          ? `Saved to Forge KVS and synced to Geniffy (${res.geniffySync.space}).`
          : 'Saved to Forge KVS shared project memory.'
      );
      await loadMemory(query);
    } catch (err) {
      setErrorMsg(err?.message || 'Could not save finding.');
    }
  };

  const handleMarkOutdated = async (findingId) => {
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await invoke('correctFinding', {
        projectKey,
        id: findingId,
        reason: `Marked outdated from ${issueKey || projectKey}`,
      });
      setStatusMsg(`Marked ${findingId} as outdated.`);
      await loadMemory(query);
    } catch (err) {
      setErrorMsg(err?.message || 'Could not update finding.');
    }
  };

  const handleAddHandoff = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await invoke('addHandoff', {
        projectKey,
        issueKey,
        done: doneText,
        next: nextText,
        broken: brokenText,
      });
      setDoneText('');
      setNextText('');
      setBrokenText('');
      setStatusMsg('Saved canonical DONE / NEXT / BROKEN handoff.');
      await loadMemory(query);
    } catch (err) {
      setErrorMsg(err?.message || 'Could not save handoff.');
    }
  };

  if (!context || (loading && !state)) {
    return <Text>Loading Oryo project memory...</Text>;
  }

  return (
    <Stack space="space.200">
      <Inline spread="space-between" alignBlock="center">
        <Stack space="space.050">
          <Heading size="small">Oryo Memory · {projectKey}</Heading>
          <Text>
            {state?.storageMode || 'Forge KVS'} · {state?.counts?.total || 0} findings ·{' '}
            {state?.counts?.handoffs || 0} handoffs
          </Text>
        </Stack>
        <Button appearance="subtle" onClick={handleSeedDemo}>
          Load Sample Incident
        </Button>
      </Inline>

      <Inline space="space.100">
        <Lozenge appearance="removed">Dead ends: {state?.counts?.deadEnds || 0}</Lozenge>
        <Lozenge appearance="success">Verified fixes: {state?.counts?.fixes || 0}</Lozenge>
        <Lozenge appearance="inprogress">Handoffs: {state?.counts?.handoffs || 0}</Lozenge>
      </Inline>

      {state?.deadEndWarnings?.length > 0 && (
        <SectionMessage
          title={`Dead-End Guard: ${state.deadEndWarnings.length} prior failed attempt(s) match this ticket`}
          appearance="warning"
        >
          <Stack space="space.075">
            {state.deadEndWarnings.slice(0, 3).map((warn) => (
              <Text key={warn.id}>
                • [{warn.issueKey || projectKey}] {warn.title}
              </Text>
            ))}
          </Stack>
        </SectionMessage>
      )}

      {errorMsg && (
        <SectionMessage title="Action blocked" appearance="error">
          <Text>{errorMsg}</Text>
        </SectionMessage>
      )}

      {statusMsg && (
        <SectionMessage title="Updated" appearance="success">
          <Text>{statusMsg}</Text>
        </SectionMessage>
      )}

      <Tabs id="oryo-tabs">
        <TabList>
          <Tab>Memory Feed</Tab>
          <Tab>Record Finding</Tab>
          <Tab>Handoffs ({state?.counts?.handoffs || 0})</Tab>
        </TabList>

        <TabPanel>
          <Stack space="space.150">
            <Inline space="space.100" alignBlock="center">
              <Textfield
                name="search"
                placeholder="Search dead ends, fixes, modules, or issue keys..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <Button appearance="primary" onClick={handleSearch}>
                Search
              </Button>
            </Inline>

            <Text>
              <Badge appearance="default">Note</Badge> {state?.notice}
            </Text>

            {(!state?.findings || state.findings.length === 0) ? (
              <SectionMessage title="No project memories yet" appearance="information">
                <Text>
                  Record a finding or click "Load Sample Incident" to preview Payflow dead ends,
                  verified fixes, and handoffs in {projectKey}.
                </Text>
              </SectionMessage>
            ) : (
              state.findings.map((item) => (
                <Box key={item.id} padding="space.150" backgroundColor="elevation.surface.raised">
                  <Stack space="space.075">
                    <Inline spread="space-between" alignBlock="center">
                      <Inline space="space.100" alignBlock="center">
                        <Lozenge appearance={item.superseded ? 'default' : categoryAppearance(item.category)}>
                          {item.superseded ? 'outdated' : categoryLabel(item.category)}
                        </Lozenge>
                        {item.issueKey && <Lozenge>{item.issueKey}</Lozenge>}
                      </Inline>
                      {!item.superseded && (
                        <Button appearance="subtle" onClick={() => handleMarkOutdated(item.id)}>
                          Mark outdated
                        </Button>
                      )}
                    </Inline>
                    <Heading size="xsmall">{item.title}</Heading>
                    <Text>{item.content}</Text>
                    {item.evidence ? <CodeBlock language="text" text={item.evidence} /> : null}
                    {item.correctionReason ? (
                      <Text>Correction note: {item.correctionReason}</Text>
                    ) : null}
                  </Stack>
                </Box>
              ))
            )}
          </Stack>
        </TabPanel>

        <TabPanel>
          <Form onSubmit={handleAddFinding}>
            <FormSection>
              <Stack space="space.150">
                <Stack space="space.050">
                  <Label labelFor="oryo-cat">Category</Label>
                  <Select
                    inputId="oryo-cat"
                    options={CATEGORY_OPTIONS}
                    value={category}
                    onChange={setCategory}
                  />
                </Stack>
                <Stack space="space.050">
                  <Label labelFor="oryo-title">Short title</Label>
                  <Textfield
                    id="oryo-title"
                    placeholder="e.g. Increasing pool max_connections still exhausts on restart"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </Stack>
                <Stack space="space.050">
                  <Label labelFor="oryo-content">Why it failed / why the fix works</Label>
                  <TextArea
                    id="oryo-content"
                    placeholder="Explain the root cause or constraint for future developers and agents."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                </Stack>
                <Stack space="space.050">
                  <Label labelFor="oryo-evidence">Evidence (optional — secrets are blocked)</Label>
                  <TextArea
                    id="oryo-evidence"
                    placeholder="pytest output, error trace, or verification result"
                    value={evidence}
                    onChange={(e) => setEvidence(e.target.value)}
                  />
                </Stack>
              </Stack>
            </FormSection>
            <ButtonGroup>
              <Button appearance="primary" type="submit">
                Save to Oryo Memory
              </Button>
            </ButtonGroup>
          </Form>
        </TabPanel>

        <TabPanel>
          <Stack space="space.200">
            <Form onSubmit={handleAddHandoff}>
              <FormSection>
                <Stack space="space.100">
                  <Label labelFor="oryo-done">DONE (one per line or semicolon-separated)</Label>
                  <TextArea
                    id="oryo-done"
                    value={doneText}
                    onChange={(e) => setDoneText(e.target.value)}
                  />
                  <Label labelFor="oryo-next">NEXT</Label>
                  <TextArea
                    id="oryo-next"
                    value={nextText}
                    onChange={(e) => setNextText(e.target.value)}
                  />
                  <Label labelFor="oryo-broken">BROKEN</Label>
                  <TextArea
                    id="oryo-broken"
                    value={brokenText}
                    onChange={(e) => setBrokenText(e.target.value)}
                  />
                </Stack>
              </FormSection>
              <Button appearance="primary" type="submit">
                Save Handoff
              </Button>
            </Form>

            {state?.handoffs?.map((h) => (
              <Box key={h.id} padding="space.150" backgroundColor="elevation.surface.raised">
                <Stack space="space.075">
                  <Inline space="space.100">
                    <Lozenge appearance="inprogress">HANDOFF</Lozenge>
                    {h.issueKey && <Lozenge>{h.issueKey}</Lozenge>}
                  </Inline>
                  <Text>DONE: {h.done?.length ? h.done.join(' · ') : 'None'}</Text>
                  <Text>NEXT: {h.next?.length ? h.next.join(' · ') : 'None'}</Text>
                  <Text>BROKEN: {h.broken?.length ? h.broken.join(' · ') : 'None'}</Text>
                </Stack>
              </Box>
            ))}
          </Stack>
        </TabPanel>
      </Tabs>
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
