# Coding rules for agents

How to write code in this repository. Product/visual truth stays in
`docs/product/SITE_SPECIFICATION.md`; file ownership in
`docs/architecture/PROJECT_STRUCTURE.md`; workflow in
`docs/agents/AI_INSTRUCTIONS.md`. This file covers code style, styling,
i18n, tests, and git hygiene — it does not restate the specification.

## Comments

- Comment **why**, not what: invariants, non-obvious ordering, timing
  couplings, and external quirks (browser behaviors, cascade order).
- Keep comments concise (1–3 lines). No restating the code, no
  changelog-style notes, no commented-out code.
- Where a magic number or a fragile CSS rule exists, the comment names
  the behavior it protects (e.g. tag-reveal delay derived from tag
  count, `:nth-child` transform stability).

## TypeScript and React

- Strict TypeScript via `tsc -b`; no `any` escapes, no unused locals
  (enforced by compiler + lint).
- Use `type` imports for type-only imports (`verbatimModuleSyntax`).
- One primary component per file; private helpers may live beside it.
  Prop types stay with the component or in `src/components/types/`.
- Prefer inferred return types; do not annotate `React.ReactElement`.
- JSX event props reference named handlers declared in the component
  body (`onClick={handleToggle}`), never inline `function` expressions
  or inline arrow literals in props. Render callbacks (`.map(...)`)
  may be arrow functions.
- No nested ternaries (`no-nested-ternary` lint): use `if/else` into a
  `let` variable before the return statement.
- Hooks: no synchronous `setState` in effects without a one-line
  `eslint-disable-next-line` justification (precedent in `Header.tsx`,
  `Ufo.tsx`). Reusable behavior goes in `src/hooks/`; components render.
- Keys in lists must be stable ids from the data, never array indexes
  for reorderable content.
- Semantic HTML first: buttons are `<button>`, links are `<a>`, toggles
  carry `aria-expanded`/`aria-controls`, icon-only controls have
  localized accessible names, decorative SVGs are `aria-hidden`.

## Styling

- Shared tokens and utilities live in `src/main.css`; component CSS
  lives beside its component. Do not put one-off class strings in
  constants files.
- Before deleting/renaming a class or custom property, grep every
  stylesheet and TSX for usages, including dynamically constructed
  names (`` `timeline-row--${variant}` ``). Run `npm run check:css-refs`.
- Tailwind arbitrary values cannot contain literal spaces: use
  underscores inside `calc()`/`max()`/`min()` (a spaced arbitrary value
  silently generates no CSS).
- The 1025px layout boundary is one coordinated value across TS media
  queries, CSS, Tailwind classes, tests, and docs (spec §5/§21) — never
  change it in one place only.
- Every interactive element needs a visible `:focus-visible` state;
  respect `prefers-reduced-motion`, `prefers-contrast`, and
  `forced-colors` blocks already present in `main.css`.
- Never fix scenery layering with arbitrary z-index on decorative
  layers or by duplicating/mirroring authored SVG assets (spec §21).
- Cross-directory imports use the `@root` alias
  (`@root/components/...`); same-directory imports stay relative.

## i18n and content

- No user-facing strings hard-coded in JSX. Add the key to
  `ETranslationKey` and to all four dictionaries in
  `src/i18n/locales/` together; keep placeholders intact.
- Display separators are spaced en dashes (`–`); `toDisplayText`
  normalizes em dashes at runtime. Compound words keep hyphens.
- Narrative copy must be genuinely localized in ru/sp/de (unit-tested);
  only brand/product/technical terms may stay identical to English.

## Data and constants

- One canonical source per fact: skill catalog, section order, timeline
  data, asset paths (`src/constants/assets.ts`), link URLs, animation
  timings (`src/constants/animations.ts`). Never re-derive the same list
  in a component.
- New public assets go through `src/constants/assets.ts` and must pass
  `npm run check:assets`; preview AVIF twins are verified there too.
- Remove dead exports/files instead of keeping them "just in case"
  (`npm run check:unused` enforces zero unused exports/translation keys).

## Tests

- Name new e2e/unit tests with the AC id they cover where one exists
  (`AC-005 ...`); ids must exist in spec §15 (unit-guarded).
- Poll measured values (`expect.poll`, `toBeVisible`, rects) — never
  fixed sleeps for animations, scrolls, or reveals.
- Playwright config emulates `prefers-reduced-motion: reduce` globally:
  typing/CSS animation is off unless a test opts back in with
  `page.emulateMedia({ reducedMotion: "no-preference" })`.
- `TypingText` renders a hidden reserve copy, so `textContent` contains
  the string twice — assert substrings + CSS, not exact equality.
- Snapshot baselines change only after reviewing the rendered change;
  re-run without `--update` afterwards to confirm green.
- Before finishing: `npm run check`, plus `npm run test:e2e` for
  UI/CSS/runtime changes and `npm run check:lighthouse` for
  performance-sensitive ones. Report commands you could not run.

## Git and secrets

- Check `git status` before editing and again before finishing;
  preserve unrelated user changes; never discard modifications you did
  not create.
- No blind destructive globs (`rm` with patterns) without a status
  check right after — a tracked doc was deleted that way once.
- Credentials exist only in environment variables at runtime: never in
  files, commits, or logs. Browser storage state and scratch scripts
  stay outside the repo or are deleted after use.
- Commit and push only when explicitly asked. Before committing, scan
  the staged diff for secrets and accidental artifacts
  (`.husky/pre-commit` enforces format, secret, and artifact guards).

## Documentation

- Behavior changes update the specification in the same change, with a
  dated decision-log entry (§22) for anything a future agent might
  otherwise revert.
- Docs must not restate versions or file contents owned elsewhere:
  link to `package.json`, constants, or source files instead.
- New docs get linked from `docs/README.md` (and root `README.md` when
  user-facing). Every backticked path in canonical docs is guarded by
  `tests/unit/specPaths.test.ts` — keep them real.
