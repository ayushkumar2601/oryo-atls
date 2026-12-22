# Oryo for Jira (Codegeist 2026)

Project-scoped engineering memory, **Dead-End Guard**, canonical **`DONE / NEXT / BROKEN` handoffs**, and an **Oryo Memory Guard** Rovo Agent built on **Atlassian Forge** (`jira:issuePanel`, `rovo:agent`, `action`, Forge KVS, and optional Geniffy Cloud sync).

## Judge Installation Link (Jira Cloud)

- **Demo Video (`< 5 min`):** [Watch on YouTube](https://youtu.be/ObqbBNuRI7Y)
- **Install Oryo on Jira:** [Open Forge Installation Link](https://developer.atlassian.com/console/install/07e1cb33-cb77-462d-ab74-0fa984bd9767?signature=AYABeFdxqys5AG5lDmpL9JrtJqYAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBbLb5dlVjDY8onxd441Yj1QAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDGZRigUoTBvDCUbptQIBEIA7oDvmEZyP15pYuNd1MiMB0X04C%2BaXN4wq%2BpkVlkiLTcX2OA5tUoQ2zjAzKq6r7JFqEDiyhWg%2FdeLleswAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgGkfvuMFneQRM0sXymrFWHoAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQM9LvZ8Hw4%2B6Gx0dyVAgEQgDuLQglQ6d%2F%2BCqDoJUVDFGlhwP9VNLj8XFxp%2BJGrgfWMyYIqFYXo6yZK1dPhjZiBT6nGvlujkN6JVW8GWgAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAUHBlOtwXCmWtVi9OLwYBiMAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAykMVXWKRFqmLhGEP8CARCAO%2Bu7pFpplw1Fp%2BVKCrdlx%2FzS77QxiqMVtDEoLzu%2BAQIubqr3TsVXVqnBkiDipkC6W4NOzI0ENZiiSUmrAgAAAAAMAAAQAAAAAAAAAAAAAAAAALTE0vuXIk3UDCs4pbAJUYL%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADI2cvIBg6%2BbYokjqvkEjPUdfslZolX%2FHIq4kuSWz2F%2F1%2BwCyUKPnHWhH3ZsWU9CisbMLgbaUBxhnyx6h7r%2Bas42ZBk%3D&product=jira)
- **Quick test steps for judges:**
  1. Install Oryo onto any Jira Cloud site using the link above.
  2. Open any Jira issue and click **Apps → Oryo Memory**.
  3. Click **Load Sample Incident** to populate Payflow dead ends, verified fixes, and a `DONE / NEXT / BROKEN` handoff.
  4. Test **Search**, **Record Finding** (secret blocking rejects keys like `gnf_live_...`), **Mark outdated**, and **Handoffs**.

## Features Included

- **Jira Issue Panel (`oryo-memory-panel`):** Native UI Kit 2 (`@forge/react`) panel showing project-scoped findings, **Dead-End Guard** warning banner for matching `failed_attempt` traps, project-wide search, `Mark outdated` corrections, `Record Finding` form, and `DONE / NEXT / BROKEN` handoffs.
- **Rovo Agent (`oryo-memory-guard`):** Exposes three callable actions (`search-oryo-memory`, `record-oryo-finding`, `record-oryo-handoff`) so Jira developers and Rovo workflows can recall dead ends before editing code.
- **Zero-Dependency Judge Mode (`@forge/kvs`):** Works immediately on any Jira Cloud site with zero external backend required. Click **Load Sample Incident** to seed Payflow dead ends, verified fixes, and a handoff.
- **Secret Blocking & Untrusted Framing:** Blocks `gnf_*`, `sk-*`, `AKIA*`, GitHub tokens, PEM keys, Bearer tokens, and DB URIs with credentials at write time (`src/guard.js`), and attaches `UNTRUSTED_CONTEXT_ONLY` framing to retrieved notes.
- **Optional Geniffy Cloud Sync (`src/geniffy.js`):** When an admin sets `GENIFFY_API_KEY` via Forge environment variables, findings and handoffs mirror to Geniffy automatically.

## Local Tests

```bash
cd forge-app
npm test
```

## Deploy & Generate Judge Installation Link

*(Use `npx --no-install forge ...` inside `forge-app/` so it uses `@forge/cli@14.2.0` instead of Foundry's `~/.foundry/bin/forge`.)*

```bash
cd /Users/ayush/Desktop/oryo/forge-app

# 1. Log in with your Atlassian email + API token
npx --no-install forge login

# 2. Register this app to your Atlassian account (updates app.id in manifest.yml)
npx --no-install forge register

# 3. Validate manifest & code
npx --no-install forge lint

# 4. Deploy to Atlassian Cloud
npx --no-install forge deploy

# 5. Install on your Jira Cloud developer site
npx --no-install forge install

# 6. (Optional) Enable live Geniffy Cloud sync
npx --no-install forge variables set --encrypt GENIFFY_API_KEY <your-scoped-key>
npx --no-install forge variables set GENIFFY_PROJECT_SPACE memora_studio1
```

After installing, open **Atlassian Developer Console → Your App → Distribution → Start sharing your app** to generate the public installation link required for your Codegeist 2026 Devpost submission.
