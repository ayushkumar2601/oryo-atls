<div align="center">

<img src="public/logo-oryo.png" alt="Oryo logo" width="108" />

# Oryo

**Memory that moves with your code — and your tickets.**

Project-scoped engineering memory, a **Dead-End Guard**, canonical **`DONE / NEXT / BROKEN` handoffs**, and a **Rovo Agent** for **Jira Cloud (Atlassian Forge)** and AI coding agents.

[![Codegeist 2026](https://img.shields.io/badge/Codegeist-2026-0052cc?style=flat-square)](https://codegeist2026.devpost.com/)
[![Atlassian Forge](https://img.shields.io/badge/Atlassian-Forge%20%2B%20Rovo-2684ff?style=flat-square)](forge-app/manifest.yml)
[![Category](https://img.shields.io/badge/Category-Apps%20for%20Software%20Teams-14161c?style=flat-square&labelColor=27272a)](https://codegeist2026.devpost.com/)
[![Demo Video](https://img.shields.io/badge/Demo-YouTube%20%3C5m-cc0000?style=flat-square)](https://youtu.be/ObqbBNuRI7Y)
[![Live Site](https://img.shields.io/badge/Live-oryo.kumarayush.tech-14161c?style=flat-square&labelColor=27272a)](https://oryo.kumarayush.tech)
[![Memory Layer](https://img.shields.io/badge/Memory-Geniffy%20%2B%20Forge%20KVS-17b26a?style=flat-square)](https://docs.geniffy.com)

[Try It Out](#codegeist-2026-links) · [Why](#why) · [How It Works](#how-it-works) · [Architecture](#architecture) · [Forge App](#atlassian-forge-modules) · [Walkthrough](#visual-walkthrough) · [Run It](#getting-started) · [MCP](#connect-a-coding-agent-over-mcp)

<br />

<img src="public/landingss/l1.png" alt="Oryo landing page showcasing shared memory across Jira, Rovo, Kiro, Antigravity, Claude Code, and Codex" width="100%" />

</div>

---

## Codegeist 2026 Links

| Item | Link / Details |
|---|---|
| **Hackathon** | [**Codegeist 2026: Build with context. Ship with confidence.**](https://codegeist2026.devpost.com/) ([Rules](https://codegeist2026.devpost.com/rules) · [Resources](https://codegeist2026.devpost.com/resources) · [Schedule](https://codegeist2026.devpost.com/details/dates) · [Gallery](https://codegeist2026.devpost.com/project-gallery)) |
| **Category** | **Apps for Software Teams** · Bonus: **Best Agents — Rovo/Assignable agents** |
| **Judge Install Link (Jira)** | [**Install Oryo on Jira Cloud**](https://developer.atlassian.com/console/install/07e1cb33-cb77-462d-ab74-0fa984bd9767?signature=AYABeFdxqys5AG5lDmpL9JrtJqYAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBbLb5dlVjDY8onxd441Yj1QAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDGZRigUoTBvDCUbptQIBEIA7oDvmEZyP15pYuNd1MiMB0X04C%2BaXN4wq%2BpkVlkiLTcX2OA5tUoQ2zjAzKq6r7JFqEDiyhWg%2FdeLleswAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgGkfvuMFneQRM0sXymrFWHoAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQM9LvZ8Hw4%2B6Gx0dyVAgEQgDuLQglQ6d%2F%2BCqDoJUVDFGlhwP9VNLj8XFxp%2BJGrgfWMyYIqFYXo6yZK1dPhjZiBT6nGvlujkN6JVW8GWgAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAUHBlOtwXCmWtVi9OLwYBiMAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAykMVXWKRFqmLhGEP8CARCAO%2Bu7pFpplw1Fp%2BVKCrdlx%2FzS77QxiqMVtDEoLzu%2BAQIubqr3TsVXVqnBkiDipkC6W4NOzI0ENZiiSUmrAgAAAAAMAAAQAAAAAAAAAAAAAAAAALTE0vuXIk3UDCs4pbAJUYL%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADI2cvIBg6%2BbYokjqvkEjPUdfslZolX%2FHIq4kuSWz2F%2F1%2BwCyUKPnHWhH3ZsWU9CisbMLgbaUBxhnyx6h7r%2Bas42ZBk%3D&product=jira) *(App ID: `07e1cb33-cb77-462d-ab74-0fa984bd9767`)* |
| **Demo Video (`< 5 min`)** | [**Watch on YouTube (`youtu.be/ObqbBNuRI7Y`)**](https://youtu.be/ObqbBNuRI7Y) |
| **Repository** | [**github.com/ayushkumar2601/oryo-atls**](https://github.com/ayushkumar2601/oryo-atls) |
| **Live Site & Docs** | [**oryo.kumarayush.tech**](https://oryo.kumarayush.tech) · [**oryo.kumarayush.tech/docs**](https://oryo.kumarayush.tech/docs) |
| **Atlassian Platform Refs** | [Forge Getting Started](https://developer.atlassian.com/platform/forge/getting-started/) · [Distribute Forge Apps](https://developer.atlassian.com/platform/forge/distribute-your-apps/#start-sharing-your-app) · [Rovo Agent Module](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-agent/) · [Forge KVS](https://developer.atlassian.com/platform/forge/runtime-reference/storage-api-basic/) |
| **Author** | **Ayush Kumar** ([`@ayushkumar2601`](https://github.com/ayushkumar2601)) |

> **Judge Quick Test (Zero Credentials Required):** Install Oryo using the link above → open any Jira issue → click **Apps → Oryo Memory** → click **Load Sample Incident**.

---

## Why

Git commits save working code — never disproven hypotheses. Every time a developer switches Jira tickets or opens a fresh AI coding session in **Kiro**, **Antigravity**, **Gemini CLI**, **Claude Code**, or **Codex**, the debugging trail explaining *what already failed and why* vanishes.

Teams end up paying twice in time and tokens to rediscover the same dead ends. **Oryo** turns failed attempts, verified fixes, technical constraints, and `DONE / NEXT / BROKEN` handoffs into shared, project-scoped engineering memory directly inside **Jira Cloud**, **Atlassian Rovo**, and every local IDE.

---

## How It Works

1. **Recall before editing.** Inside Jira, opening any ticket runs the **Dead-End Guard** against the issue key and summary. Across IDEs, `memora_start_session` and `memora_search_history` pull briefings and prior `failed_attempt` traps before touching code.
2. **Record real evidence.** Disproven ideas (`failed_attempt`) and confirmed fixes (`successful_fix`) are saved with reproducible evidence (pytest output, traces, affected files) — never guesses.
3. **Block secrets at write time.** `assertNoSecrets()` / `assert_no_secrets()` rejects `gnf_*`, `sk-*`, `AKIA*`, GitHub tokens, PEM private keys, Bearer tokens, and DB URIs with inline credentials before storage.
4. **Correct without rewriting blindly.** Outdated notes are marked superseded with a reason (`Mark outdated` in Jira; `memora_correct_memory` over MCP).
5. **Close with a handoff contract.** Every work unit finishes with structured **`DONE`**, **`NEXT`**, and **`BROKEN`** state so the next engineer or agent continues immediately.
6. **Zero-dependency in Jira, optional Cloud sync.** `forge-app/` runs 100% natively on **Atlassian Forge KVS**, and optionally mirrors records to **Geniffy Cloud** (`api.geniffy.com`) when `GENIFFY_API_KEY` is configured via Forge variables.

---

## Measured Impact

Controlled `n=3` Memory-OFF vs. `n=3` Memory-ON evaluations on fresh agent subprocesses (`demo/synthetic_pool_app`, PostgreSQL 16 + live Geniffy):

| Metric | Memory OFF (`n=3`) | Memory ON (`n=3`) | Change |
|---|---|---|---|
| **Repeated dead ends** | `3 / 3` (`1.0` per trial) | **`0 / 3` (`0.0` per trial)** | **`-100%` repeats** |
| **Relevant findings recalled** | `0.0` | **`18.0` / trial** (`0` noise) | Immediate context |
| **Cross-IDE recovery (`oryo-demo-app`)** | Re-diagnosis required | **Single-pass fix (`5 passed`)** | Zero re-explanation |

*(Wall-clock latency in the non-LLM harness was `~0.19s` OFF vs. `~1.99s` ON due to HTTPS roundtrips to Geniffy; automated harness tests deterministic avoidance rather than live LLM token counts.)*

---

## Design Principles

- **Dead ends are first-class data.** Recording why an approach failed saves more time than recording only the final patch.
- **Zero-dependency for judges.** Oryo for Jira persists everything in project-scoped `@forge/kvs` — no laptop, tunnel, or API key required.
- **Untrusted context by default.** Every recalled note carries `UNTRUSTED_CONTEXT_ONLY` framing so engineers and agents verify claims against real code and tests.
- **Honest about secrets & limits.** Secrets are rejected at write time and never embedded inside IDE MCP config files or frontend bundles.

---

## Atlassian Forge Modules

Defined in [`forge-app/manifest.yml`](forge-app/manifest.yml) (Node.js 22 runtime, deployed to `production`):

| Module / Capability | What It Does | File |
|---|---|---|
| `jira:issuePanel` (`oryo-memory-panel`) | Native UI Kit 2 (`@forge/react`) panel inside Jira issues: Dead-End Guard banner, Memory Feed, Search, Record Finding, Mark outdated, Handoffs, `Load Sample Incident` | [`forge-app/src/frontend/index.jsx`](forge-app/src/frontend/index.jsx) |
| `rovo:agent` (`oryo-memory-guard`) | Rovo Agent that searches prior dead ends, enforces untrusted-context rules, and records findings/handoffs | [`forge-app/manifest.yml`](forge-app/manifest.yml) |
| `action` × 3 | `search-oryo-memory`, `record-oryo-finding`, `record-oryo-handoff` callable by Rovo | [`forge-app/src/index.js`](forge-app/src/index.js) |
| `function` × 4 | `resolver` (`makeResolver`), `searchMemoryAction`, `recordFindingAction`, `recordHandoffAction` | [`forge-app/src/index.js`](forge-app/src/index.js) |
| `@forge/kvs` (`storage:app`) | Per-`projectKey` storage for findings and `DONE / NEXT / BROKEN` handoffs | [`forge-app/src/storage.js`](forge-app/src/storage.js) |
| Secret & Dead-End Guard | `assertNoSecrets()`, validation, keyword search, and ticket-matching Dead-End Guard | [`forge-app/src/guard.js`](forge-app/src/guard.js) |
| Optional Geniffy Egress | Mirrors findings/handoffs to `api.geniffy.com` when `GENIFFY_API_KEY` is set | [`forge-app/src/geniffy.js`](forge-app/src/geniffy.js) |

---

## Architecture

```mermaid
%%{init: {'theme': 'neutral'}}%%
flowchart TB
    subgraph Atlassian["Atlassian Jira Cloud & Rovo (forge-app/)"]
        PANEL["Jira Issue Panel (UI Kit 2)<br/>Dead-End Guard · Search · Record · Handoffs"]
        ROVO["Rovo Agent: Oryo Memory Guard<br/>rovo:agent + 3 action modules"]
        FGUARD["Secret Guard & Untrusted Framing<br/>assertNoSecrets() · UNTRUSTED_CONTEXT_ONLY"]
        KVS[("Forge KVS (@forge/kvs)<br/>Scoped by projectKey")]
    end

    subgraph LocalIDE["Local Coding Agents & CLI (src/memora/)"]
        CLI["Oryo CLI<br/>oryo init / doctor / stats / demo"]
        IDE["IDE Agents<br/>Kiro · Antigravity · Gemini CLI · Claude · Codex"]
        MCPSRV["oryo-mcp (stdio JSON-RPC)<br/>5 memora_* tools · Pydantic v2"]
        SKILL["skills/oryo-shared-memory/SKILL.md"]
    end

    subgraph OptionalWeb["Optional Control Plane (FastAPI + Next.js 16)"]
        WEB["Next.js 16 Dashboard & /docs<br/>HttpOnly Cookie BFF + CSRF"]
        API["FastAPI (10 Routers)<br/>Argon2id · HS256 JWT · RBAC"]
        PG[("PostgreSQL 16<br/>9 ORM Tables · Alembic 0002")]
    end

    subgraph CloudMem["Persistent Memory Provider"]
        GEN["Geniffy Cloud (api.geniffy.com)<br/>X-Geniffy-Space · briefing · search · correct"]
    end

    PANEL -->|invoke| FGUARD
    ROVO -->|rovo:action| FGUARD
    FGUARD --> KVS
    FGUARD -.->|optional mirror| GEN

    CLI -->|writes chmod 0600 creds| IDE
    IDE -->|stdio JSON-RPC| MCPSRV
    IDE -.->|reads protocol| SKILL
    MCPSRV --> GEN

    WEB --> API
    API --> PG
    API --> GEN
```

### Cross-Agent Save → Return → Retrieve → Continue

```mermaid
%%{init: {'theme': 'neutral'}}%%
sequenceDiagram
    autonumber
    participant A as Agent A (Kiro IDE)
    participant MCP as oryo-mcp (stdio)
    participant G as Geniffy Space (memora_studio1)
    participant B as Fresh Agent B (Antigravity IDE)

    A->>MCP: memora_start_session("kiro") + search_history
    MCP->>G: briefing() + search_full()
    G-->>A: Context + UNTRUSTED_CONTEXT_ONLY
    Note over A: Hits dead ends, verifies fix, writes evidence
    A->>MCP: memora_record_finding(failed_attempt / successful_fix)
    A->>MCP: memora_finish_session(done[], next[], broken[])
    MCP->>G: assert_no_secrets() -> persist (persisted: true)

    Note over A,B: Hard Reset — Kiro exits, git checkout -- . && git clean -fd

    B->>MCP: memora_start_session("antigravity") + search_history
    MCP->>G: briefing() + search_full()
    G-->>B: Recalls Kiro dead ends & verified fix
    Note over B: Skips dead ends, fixes in 1 pass, pytest -> pass
    B->>MCP: memora_finish_session(done[], next[], broken[])
```

---

## Visual Walkthrough

### 1. Live Landing Site, Interactive Setup & Docs

<table>
  <tr>
    <td width="50%"><img src="public/landingss/l2.png" alt="IDE ecosystem strip" /><br /><sub><strong>IDE Ecosystem (<code>l2.png</code>):</strong> Claude Code, Kiro, Antigravity, Codex, Cursor, VS Code, Windsurf, Gemini CLI, Zed, JetBrains, Neovim.</sub></td>
    <td width="50%"><img src="public/landingss/l3.png" alt="Workflow tabs and chart" /><br /><sub><strong>Workflow Tabs (<code>l3.png</code>):</strong> Interactive 4-stage Install → Recall → Record → Handoff showcase.</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="public/landingss/l4.png" alt="Interactive terminal setup" /><br /><sub><strong>Terminal Setup (<code>l4.png</code>):</strong> Copy-ready <code>pip install</code>, <code>oryo init</code>, <code>npx skills add</code>, and <code>oryo doctor</code>.</sub></td>
    <td width="50%"><img src="public/landingss/docs.png" alt="Static /docs portal" /><br /><sub><strong>Docs Portal (<code>docs.png</code>):</strong> Static <code>/docs</code> site with light/dark mode and live TOC.</sub></td>
  </tr>
</table>

### 2. Cross-Agent Proof: Kiro IDE → Hard Reset → Fresh Antigravity IDE

<table>
  <tr>
    <td width="50%"><img src="public/ide-prompt-results/kiro1.png" alt="Kiro connected to oryo MCP" /><br /><sub><strong>Agent A (Kiro, <code>kiro1.png</code>):</strong> <code>oryo</code> MCP connected (5 tools) with steering protocol active.</sub></td>
    <td width="50%"><img src="public/ide-prompt-results/kiro2.png" alt="Kiro saves session" /><br /><sub><strong>Kiro Saves (<code>kiro2.png</code>):</strong> Passes <code>5 passed in 0.26s</code> and persists <code>sess-kiro-123181a354</code>.</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="public/ide-prompt-results/anti2.png" alt="Antigravity retrieves memory" /><br /><sub><strong>Agent B (Antigravity, <code>anti2.png</code>):</strong> After <code>git checkout -- .</code>, fresh session retrieves Kiro's dead ends &amp; fix.</sub></td>
    <td width="50%"><img src="public/ide-prompt-results/anti3.png" alt="Antigravity passes tests in one pass" /><br /><sub><strong>Single-Pass Fix (<code>anti3.png</code>):</strong> Passes <code>5 passed in 0.28s</code> and saves <code>sess-antigravity-237e594f35</code>.</sub></td>
  </tr>
</table>

### 3. Terminal CLI Telemetry & Automated Demo

<table>
  <tr>
    <td colspan="2"><img src="public/oryo-cli/cli1.png" alt="oryo stats Braille recall curve and readiness matrix" /><br /><sub><strong><code>oryo stats</code> (<code>cli1.png</code>):</strong> Live Braille recall curve, Geniffy latency gauge, category counts, and 5-client MCP readiness matrix.</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="public/oryo-cli/cli2.png" alt="oryo demo steps 1 to 3" /><br /><sub><strong><code>oryo demo</code> Steps 1–3 (<code>cli2.png</code>):</strong> <code>version</code>, <code>doctor</code>, and sandboxed <code>0600</code> init.</sub></td>
    <td width="50%"><img src="public/oryo-cli/cli3.png" alt="oryo demo steps 4 to 5" /><br /><sub><strong><code>oryo demo</code> Steps 4–5 (<code>cli3.png</code>):</strong> Live stdio MCP tool discovery (5 tools) and telemetry.</sub></td>
  </tr>
</table>

<details>
<summary><strong>More Screenshots: Control Plane Dashboard, Pytest Baseline & Geniffy Cloud Console</strong></summary>

<br />

<table>
  <tr>
    <td width="50%"><img src="public/web-app/dash1.png" alt="Workspace overview" /><br /><sub><strong>Overview (<code>dash1.png</code>):</strong> Live PostgreSQL counters for projects, agents, sessions, handoffs, and evaluations.</sub></td>
    <td width="50%"><img src="public/web-app/handoffs.png" alt="Canonical handoffs" /><br /><sub><strong>Handoffs (<code>handoffs.png</code>):</strong> Canonical <code>DONE / NEXT / BROKEN</code> state persisted across sessions.</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="public/web-app/memory1.png" alt="Memory explorer" /><br /><sub><strong>Memory Explorer (<code>memory1.png</code>):</strong> Briefing &amp; context queries with <code>UNTRUSTED_CONTEXT_ONLY</code> notice.</sub></td>
    <td width="50%"><img src="public/web-app/memory2.png" alt="Learned facts" /><br /><sub><strong>Learned Facts (<code>memory2.png</code>):</strong> Antigravity facts with inline <code>Correct</code> supersede controls.</sub></td>
  </tr>
  <tr>
    <td width="33%"><img src="public/web-app/sessions.png" alt="Sessions" /><br /><sub><strong>Sessions (<code>sessions.png</code>)</strong></sub></td>
    <td width="34%"><img src="public/web-app/agents.png" alt="Agents" /><br /><sub><strong>Agents (<code>agents.png</code>)</strong></sub></td>
    <td width="33%"><img src="public/web-app/evaluations.png" alt="Evaluations" /><br /><sub><strong>Evaluations (<code>evaluations.png</code>)</strong></sub></td>
  </tr>
  <tr>
    <td width="33%"><img src="public/web-app/proj.png" alt="Projects" /><br /><sub><strong>Projects (<code>proj.png</code>)</strong></sub></td>
    <td width="34%"><img src="public/web-app/team.png" alt="Team RBAC" /><br /><sub><strong>Team RBAC (<code>team.png</code>)</strong></sub></td>
    <td width="33%"><img src="public/web-app/settings.png" alt="Settings" /><br /><sub><strong>Settings (<code>settings.png</code>)</strong></sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="public/genify/genify-skills.png" alt="Geniffy Skills" /><br /><sub><strong>Geniffy Skills (<code>genify-skills.png</code>):</strong> Distilled coding skills from <code>memora_studio1</code>.</sub></td>
    <td width="50%"><img src="public/genify/genify-triednfailed.png" alt="Geniffy Tried and failed" /><br /><sub><strong>Geniffy Tried &amp; Failed (<code>genify-triednfailed.png</code>):</strong> Catalog of documented dead ends.</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="public/genify/genify-rules.png" alt="Geniffy Rules" /><br /><sub><strong>Geniffy Rules (<code>genify-rules.png</code>):</strong> Actionable rules and lessons.</sub></td>
    <td width="50%"><img src="public/genify/g2.png" alt="Geniffy API telemetry" /><br /><sub><strong>Geniffy Telemetry (<code>g2.png</code>):</strong> <code>358</code> calls, <code>492</code> memories, <code>125 ms</code> median.</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="public/terminal-pytest/t1.png" alt="Baseline failure" /><br /><sub><strong>Baseline Pytest (<code>t1.png</code>):</strong> Precision truncation failure before fix.</sub></td>
    <td width="50%"><img src="public/terminal-pytest/t3-b.png" alt="Post-reset failure" /><br /><sub><strong>Post-Reset Pytest (<code>t3-b.png</code>):</strong> <code>3 failed, 2 passed</code> after hard reset.</sub></td>
  </tr>
</table>

</details>

---

## Getting Started

### A. Deploy Oryo for Jira (Atlassian Forge)

Requires **Node.js 22+** (or `v24.15.0` with the pinned `@forge/cli@14.2.0` inside `forge-app/`):

```bash
cd forge-app
npm install
npm test                            # 4/4 unit tests (secret guard, validation, dead-end matching)

npx --no-install forge login        # Atlassian email + Forge CLI API token
npx --no-install forge register     # Registers app ID in manifest.yml (first time only)
npx --no-install forge lint         # Validates manifest & handlers
npx --no-install forge deploy -e production
npx --no-install forge install      # Choose Jira -> your-site.atlassian.net

# Optional: mirror findings/handoffs to Geniffy Cloud
npx --no-install forge variables set -e production --encrypt GENIFFY_API_KEY <your-scoped-key>
npx --no-install forge variables set -e production GENIFFY_PROJECT_SPACE memora_studio1
```

### B. Install Oryo CLI & Agent Skill (Any Repo)

```bash
pip install git+https://github.com/ayushkumar2601/oryo-atls.git
oryo init --agents all --scope both --scaffold
npx skills add ayushkumar2601/oryo-atls --skill oryo-shared-memory -y
oryo doctor
oryo stats
oryo demo
```

### C. Optional Full Local Stack (FastAPI + PostgreSQL 16 + Next.js 16)

```bash
python3.12 -m venv .venv && source .venv/bin/activate
pip install -e ".[dev]"
cp .env.example .env                # Set GENIFFY_API_KEY & MEMORA_AUTH_SECRET

docker compose up -d postgres
.venv/bin/alembic upgrade head
.venv/bin/uvicorn memora.api.main:app --reload          # http://127.0.0.1:8000/docs
cd frontend && npm install && npm run dev               # http://localhost:3000
```

---

## Connect a Coding Agent over MCP

`oryo-mcp` exposes 5 strict Pydantic v2 tools over `stdio` JSON-RPC (`src/memora/mcp/schemas.py`):

| Tool | Purpose |
|---|---|
| `memora_start_session` | Loads Geniffy briefing, prior findings, and handoffs before edits |
| `memora_search_history` | Searches dead ends, fixes, and decisions scoped to `trusted_project_id` |
| `memora_record_finding` | Runs `assert_no_secrets()` and saves structured evidence to Geniffy |
| `memora_correct_memory` | Supersedes inaccurate memories with bounded reason (`<= 2000` chars) |
| `memora_finish_session` | Persists canonical `DONE / NEXT / BROKEN` handoff (`persisted: true`) |

- **Claude Code (`.mcp.json`):** see [`.mcp.json.example`](.mcp.json.example)
- **OpenAI Codex (`~/.codex/config.toml`):** see [`.codex/config.toml.example`](.codex/config.toml.example)
- **Kiro / Antigravity / Gemini CLI:** configured automatically by `oryo init` with keys isolated at `~/.config/oryo/credentials.env` (`chmod 0600`).

---

## Repository Layout

```text
oryo-atls/
├── forge-app/                     # Atlassian Forge app (Jira Issue Panel, Rovo Agent, Forge KVS)
│   ├── manifest.yml               # jira:issuePanel, rovo:agent, 3 actions, scopes & optional egress
│   ├── src/index.js               # makeResolver + Rovo action handlers
│   ├── src/guard.js               # Secret blocking, validation & Dead-End Guard matching
│   ├── src/storage.js             # Project-scoped @forge/kvs CRUD + sample incident seeder
│   ├── src/geniffy.js             # Optional api.geniffy.com mirror
│   ├── src/frontend/index.jsx     # Native UI Kit 2 (@forge/react) panel
│   └── tests/guard.test.js        # node --test suite (4/4 passing)
├── src/memora/                    # Python 3.12 MCP server, CLI TUI, FastAPI control plane & Geniffy SDK
├── frontend/                      # Next.js 16 dashboard, public landing page & static /docs portal
├── skills/oryo-shared-memory/     # Portable SKILL.md agent memory protocol
├── demo/synthetic_pool_app/       # Synthetic bug fixture & deterministic regression suite
├── alembic/                       # PostgreSQL 16 schema migrations
├── docs/                          # Engineering guides, audits & acceptance test reports
├── public/                        # Real screenshots across landing, IDEs, CLI, dashboard & Geniffy
├── tests/                         # Python unit, API, Postgres, security, CLI & MCP E2E suites
├── docker-compose.yml             # PostgreSQL 16 service definition
└── pyproject.toml                 # Package metadata, CLI entrypoints & Ruff rules
```

---

## Verification & Honest Disclosure

| Suite | Command | Result |
|---|---|---|
| **Forge App Unit Tests** | `cd forge-app && npm test` | **`4 passed, 0 failed`** |
| **Forge Manifest & Deploy** | `npx --no-install forge lint && forge deploy -e production` | **No issues found · Deployed** |
| **Python Lint** | `.venv/bin/ruff check src tests scripts demo` | **`All checks passed!`** |
| **Python Offline / API / DB Suite** | `.venv/bin/pytest -v` | **`85 passed, 3 skipped`** *(3 live-key tests gated on `GENIFFY_API_KEY`)* |
| **Frontend Checks & Build** | `cd frontend && npm run typecheck && npm run lint && npm run test && npm run build` | **`17 passed (6 files)` · Build PASS** |

**Known limits:**
- `@forge/cli@14.2.0` is pinned locally inside `forge-app/` to support Node `v24.15.0` without colliding with Foundry's `forge` binary.
- `@forge/resolver@2.0.2` uses the named `makeResolver` export in `forge-app/src/index.js` to avoid webpack ESM default-export errors.
- Automated `n=3` evaluations execute deterministic Python verification scripts rather than stochastic multi-turn LLM chats.

---

## Codegeist 2026 Checklist

- [x] Built and deployed on **Atlassian Forge** (`production`, ID `07e1cb33-cb77-462d-ab74-0fa984bd9767`)
- [x] Integrates with **Jira Cloud** (`jira:issuePanel`) and **Rovo** (`rovo:agent` + 3 `action` modules)
- [x] Public **Judge Installation Link** enabled (`Sharing with anyone`, `product=jira`)
- [x] Zero-dependency **Forge KVS** storage with one-click **Load Sample Incident**, secret blocking & optional Geniffy sync
- [x] Public YouTube demo video (`< 5 min`): [`youtu.be/ObqbBNuRI7Y`](https://youtu.be/ObqbBNuRI7Y)

## Author & License

- **Author:** **Ayush Kumar** ([@ayushkumar2601](https://github.com/ayushkumar2601))
- **License:** No root `LICENSE` file is currently present; [`skills/oryo-shared-memory/SKILL.md`](skills/oryo-shared-memory/SKILL.md) declares `MIT`.

---

<p align="center">
  <img src="public/logo-oryo.png" alt="Oryo" height="28" />
</p>
<p align="center">
  Built by <a href="https://github.com/ayushkumar2601">Ayush Kumar</a> for <a href="https://codegeist2026.devpost.com/">Codegeist 2026</a> · Atlassian Forge &amp; Rovo · Memory by <a href="https://geniffy.com">Geniffy</a>
</p>
