# OpenCode setup for this repository

Project-level OpenCode configuration lives in three places. Everything
here is committed so every agent/session gets the same guidance.

## Configuration (`opencode.json`)

- `instructions` — files loaded into every session after `AGENTS.md`:
  - `docs/agents/AI_INSTRUCTIONS.md` — workflow, routing, pitfalls
  - `docs/agents/CODING_RULES.md` — code/style/test/git rules
  - `docs/architecture/PROJECT_STRUCTURE.md` — ownership & dependency rules

  The product specification
  (`docs/product/SITE_SPECIFICATION.md`) is deliberately **not** in this
  list (it is ~1,100 lines); agents read its routed sections on demand.

- `mcp.servers.playwright` — Microsoft Playwright MCP
  (`npx -y @playwright/mcp@latest`), started on demand by OpenCode.
  First use downloads the package; browsers are the ones managed by
  Playwright. Check connection with `opencode mcp list` or `/mcps`.
  This replaces ad-hoc screenshot scripts for most browser tasks;
  `scripts/visual-check.mjs` remains for batch matrix captures.

Config edits reload live (no restart needed; `/reload` forces it).

## Skills (`.opencode/skills/`)

Loaded on demand by ID or when the model matches the description:

| Skill               | When to use                                                                    |
| ------------------- | ------------------------------------------------------------------------------ |
| `stage-screenshots` | Recapturing the 24 Omnora project screenshots from stage.omnora.com            |
| `visual-qa`         | Any UI/CSS/scenery change — viewport matrix, measurements, snapshot discipline |
| `css-token-safety`  | Before deleting/renaming CSS classes or custom properties                      |
| `spec-maintenance`  | Behavior changes that must update the specification in the same change         |

## Commands (`.opencode/commands/`)

Custom slash commands available in the TUI:

- `/verify` — run the full gate (`npm run check`, then e2e/Lighthouse
  as applicable) and report per-step results
- `/visual-check` — capture the standard viewport matrix via
  `scripts/visual-check.mjs` for visual review
- `/stage-shots` — recapture project screenshots (loads the
  `stage-screenshots` skill)

## Secrets

- Never put credentials in this file, `opencode.json`, skills, or any
  committed file. Stage-site credentials are supplied per task through
  environment variables only.
- MCP auth tokens belong in environment variables referenced as
  `{env:NAME}` — never inline.
