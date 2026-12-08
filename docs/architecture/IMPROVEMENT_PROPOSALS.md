# Improvement proposals

Backlog of optimization, refactoring, and documentation proposals from the
2026-12-08 architecture audit. This file is a working backlog, not a
specification: accepted items move into `docs/product/SITE_SPECIFICATION.md`
(or the decision log in its §22) when implemented, and their row here is
deleted. Baseline measurements below are from the 2026-12-08 audit.

Effort: S (≤1 day), M (2–3 days), L (>3 days). Risk refers to regression
risk against the specification invariants, especially §18/§21 (timeline
geometry, scenery).

## Status audit (2026-12-08, end of session)

Implemented and verified in the working tree (uncommitted):
A1, A2, A3, A4, A5, A6, A7, B1/D3, B2, B3 (measured — see its section;
no artwork change warranted), C1, C2, D1, D2, E2, E3 (Actions bumped to
the latest verified majors: checkout v7, setup-node v7, configure-pages
v6, deploy-pages v5, upload-pages-artifact v5). D1 was completed with
AC-prefixed tests for AC-002/004/005/006/007/008/009/013/017/018 plus a
unit derivation test; remaining verification notes live in the
specification §15 traceability table.
Also implemented during the same session: dormant `showToggle`/
`showMobileToggle` timeline props removed; hero CTA reveal reworked
(no per-character typing inside the CV button; buttons fade in together
after the prompt, white text); all 24 project screenshots recaptured
from stage.omnora.com (WebP masters, thumbs, and AVIF twins regenerated;
dimensions updated in `src/constants/projects.ts`).
Not implemented: B4 (deliberately skipped — behavior contract, see its
section), E4 (this table is the first status pass; quarterly cadence to
be kept by maintainers).

## Done in the 2026-12-08 pass (for context, not backlog)

> Superseded later the same day at the owner's request: the hero tag
> curation/“All skills” disclosure was reverted to the full tag wall,
> the hero location pill moved into the Profile summary, and the hero
> CTA buttons were restyled to the shared compact-control look. See
> specification §22.

- Dead code removed: `src/utils/dom.ts`, `SOCIAL_IMAGE_URL`, five unused
  i18n keys, the `src/main.tsx` shim (`index.html` loads `entry-client`).
- Stale file paths in the specification fixed; a unit test
  (`tests/unit/specPaths.test.ts`) now guards backticked repository paths
  in the three canonical docs against drift.
- Specification: table of contents, decision log (§22), corrected entry
  points and file maps.
- `AI_INSTRUCTIONS.md`: task-routing table and verification cheat sheet.
- CI: `format:check` added to the quality job; README verify commands
  aligned with specification §20.

## A. Refactoring large components

### A1. Split `Timeline.tsx` (416 lines) into hooks — M, medium risk

Evidence: five `useEffect`s own focus-phase transitions, RAF measurement,
resize observing, and line geometry inline; `createHandleTimelineItemToggle`
is a factory closing over eight pieces of state.

Proposal: extract `useTimelineFocusMachine` (phase + focused id + exit
flag), `useTimelineMeasurement` (focus shift + line height + resize), and
`useMobileExpansion`. Keep `Timeline` as composition + render state.

Guard first: specification §18 warns that focus geometry is measured from
live DOM. Add the missing AC-008 assertions (see D1) before moving code,
then verify with the mobile-header parity and timeline e2e tests. No
behavior or snapshot change is acceptable here.

### A2. Extract hero typing view-model from `Info.tsx` (345 lines) — S, low risk

Evidence: ~25 derived booleans/cursors are computed inline; after the
secondary content mounts, the remaining typing steps re-render the whole
`Info` subtree (including the mounted tag list) on every tick.

Proposal: extract `useHeroTyping()` returning a flat view model, and a
`HeroCtaRow` presentational component. Typing text consumers stay mounted
per stable-width contract (§7); measure re-render count in React DevTools
profiler before/after if the split is justified.

### A3. Extract screenshot gestures from `ScreenshotPreview.tsx` (319 lines) — S, low risk

Evidence: pointer pan/swipe/zoom state machine (`gestureRef`,
`handlePointerDown/Move/Up`) is interleaved with rendering, rail scrolling,
and dialog backdrop handling.

Proposal: `useScreenshotGestures({ isZoomed, hasNavigation, onNavigate })`
returning the viewport handlers. Behavior is already covered by the AC-017
e2e test; add the remaining white-space cases from D1 before refactoring.

### A4. Split locale detection from document-meta updates — S, low risk

Evidence: `src/i18n/useLocale.ts` mixes browser-locale detection,
persistence, URL sync, and DOM meta/title updates in one hook, which makes
the meta logic untestable without React.

Proposal: pure `applyLocaleMetadata(locale)` util in
`src/i18n/metadata.ts` (or `src/utils/`), called by the hook. Enables the
AC-018 unit assertions in D1 (invalid locale, fallback chain).

### A5. Split `translations.ts` (≈1,000 lines) per locale — S, low risk

Evidence: one file holds all four locale dictionaries plus imports; it is
the largest source file and the most likely merge-conflict and
agent-context pain point.

Proposal: `en.ts`, `ru.ts`, `sp.ts`, `de.ts` under `src/i18n/locales/`,
composed into the same typed `Record` in `translations.ts`. `ETranslationKey`
stays the single key registry; no runtime or bundle change.

### A6. Resolve `constants/` → `components/` inversions — S, low risk

Evidence (dependency-direction diagram in `PROJECT_STRUCTURE.md` vs code):
`linkIcons.ts` imports icon components; `education.ts`, `experience.ts`,
and `projects.ts` import types from `components/Timeline/types`;
`assets.ts` imports illustration SVGs from `components/illustrations/`
(documented exception in the specification §19).

Proposal: move `LINK_ICON_BY_ID` into `Links.tsx`; move shared timeline
data types to `src/components/types/` and re-point constants there
(types-only, no cycle). Keep the SVG asset exception but state it
explicitly in `PROJECT_STRUCTURE.md` next to the diagram instead of
leaving a silent violation.

### A7. Unexport internal-only symbols — S, trivial

Evidence: `AboutStoryBlock` (`constants/about.ts`), `I18nContextValue`
(`i18n/I18nContext.ts`), and `isLocale` (`utils/locale.ts`) are exported
but only used inside their own module. `ALL_SKILL_TAGS` is used by unit
tests only — keep it exported and note the test dependency.

## B. Performance

### B1. JS budget is close to its raw-size ceiling — S, low risk

Evidence: production `index` JS is ≈401 kB raw / ≈121 kB gzip against a
420 kB raw limit in `scripts/check-budgets.mjs`. Raw size varies with the
minifier (Vite 8/Rolldown already shifted it), gzip tracks transfer cost.

Proposal: express the JS (and CSS) budgets in gzip bytes in
`check-budgets.mjs`, keeping the current gzip sizes as the ceiling minus a
small margin. Review any threshold change as a product decision
(AC-016), not as a way to hide growth.

### B2. Full-size AVIF screenshots for the preview — M, low risk

Evidence: preview loads full-size WebP screenshots (63 kB–1.6 MB each,
≈7 MB total on disk); thumbnails are already small AVIF. Initial load is
unaffected (lazy dialog), but zoomed inspection on slow links pays for
WebP.

Proposal: generate full-resolution AVIF twins next to the WebP files,
reference them from `constants/projects.ts`-driven metadata like the
thumbnail pattern, and compare zoomed rendering at 100%/200% before
switching. Keep WebP as the fallback only if AVIF coverage in target
browsers becomes a concern.

### B3. Measure night-sky DOM cost before touching the artwork — S, low risk

**Measured 2026-12-09:** `night-sky.svg` has 1,108 light-DOM elements
(576 circles, 516 paths) with 2 `<use>` instances (one mirrored), and
`mountain-mist.svg` 1,691 elements — trivial against the page DOM and
decoded as isolated `<img>` SVGs. No artwork change is warranted; §21
composition stays as-is.

Evidence: `night-sky.svg` (≈1.1 MB after SVGO) uses a mirrored
`<use>` of the whole scene, so the parsed DOM contains the star field
twice. Specification §21 forbids composition changes without visual
review.

Proposal: measure parsed-DOM node count and `PerformanceObserver`
long-task contribution under throttling first. Only if the cost is
material, propose a spec-reviewed variant (e.g. stars-only extension
already used on the left) with the §21.6 screenshot matrix.

### B4. Tag-reveal layout reads — S, medium risk, likely skip

Evidence: `useTagRevealAnimation` reads `offsetTop`/`clientHeight` inside
the reveal loop and smooth-scrolls per row. The one-by-one/one-row
interaction is a product requirement (§8), so CSS scroll-driven
alternatives are out of scope without a spec change. If profiling shows
layout thrash on low-end devices, cache row geometry per scroll frame
instead of changing behavior.

## C. Removal candidates (remaining)

### C1. One-off unused-CSS audit — S, low risk

Evidence: no unused-selector tooling exists; component CSS grew alongside
refactors (e.g. print rules in `main.css` referencing many selectors).

Proposal: one-time audit (e.g. `stylelint` with a no-unused-selectors
rule in a scratch config, or manual grep per selector) and delete dead
rules. Do not add permanent CSS linting unless the audit finds recurring
dead rules. Verify with the fullPage print-mode e2e test.

### C2. Local artifact hygiene — S, trivial

Evidence: `.DS_Store` files under `public/` are copied into local `dist/`
builds (CI is unaffected: fresh checkout has none). `.gitignore` already
covers them.

Proposal: delete local copies when preparing a release build; no repo
change needed. Revisit only if a stray file is ever committed.

## D. Tests

### D1. Close the AC traceability gaps listed in specification §15 — M/L, low risk

The traceability table already enumerates the remaining verification.
Prioritized additions:

1. AC-005: CTA/CV reachability in all four locales at 280px and 320px;
   reduced-motion hero assertions.
2. AC-006: desktop summary keys capitalization, toggle reveal + scroll,
   mobile story visibility without toggle.
3. AC-007: `COMMON_SKILL_TAGS` derivation from the catalog, hover/focus
   orange state, reduced-motion tag visibility.
4. AC-008: timeline newest-first ordering, focus phases, mobile
   independent expansion, rail alignment.
5. AC-009: gallery breakpoint behavior at 1024/1025px.
6. AC-017: safe-area spacing in the mobile menu, screenshot mouse pan,
   touch swipe, backdrop-origin close.
7. AC-018: invalid-locale fallback, browser-detection precedence,
   translation fallback chain (pairs with A4).

### D2. Prefix e2e test names with acceptance IDs — S, trivial

Evidence: test names describe behavior but are not grep-mapped to AC
criteria, so coverage audits require reading bodies.

Proposal: name new tests `AC-005 …`, `AC-008 …` etc. and add the ID to
existing tests when touching them. No renames-only churn PR.

### D3. Gzip budget assertion — S, low risk

See B1: assert gzip sizes in `check-budgets.mjs` (and keep `check:assets`
for existence). This replaces the fragile raw-size ceiling.

## E. Documentation and CI

### E1. Keep the specification a monolith — revisit at >1,500 lines — trivial

Evidence: agents are instructed to read the whole specification; splitting
it would force multi-file loading and reintroduce drift between parts.
The contents list, task routing, and decision log (§22) now provide
navigation. Revisit only if the file grows past ~1,500 lines, and then
split by section groups with this file kept as the index.

### E2. Remove duplicated content snapshots from the specification — S, low risk

Evidence: §9 embeds a copy of the profile SUMMARY object and §2 lists
stack versions; both drift (stale paths already happened once and are now
guarded by `specPaths.test.ts`, which cannot guard prose). `package.json`
is the authoritative version source.

Proposal: in §9 keep the semantic field list (names + meaning) and link
to `src/layout/About/About.tsx` instead of reproducing the object literal;
in §2 keep only constraints and decisions (e.g. “TypeScript 7 blocked by
typescript-eslint”) with versions owned by `package.json`. The path guard
test stays as the safety net for file references.

### E3. Bump GitHub Actions majors — S, low risk

Evidence: `actions/checkout@v4` and `actions/setup-node@v4` in both
workflows; Node is already unified on 24. Latest major versions could not
be verified from the audit environment (no `gh` CLI).

Proposal: when a maintainer with GitHub access picks this up, bump
`checkout`, `setup-node`, `configure-pages`, `deploy-pages`, and
`upload-pages-artifact` to current majors, run both workflows, and record
the result in the decision log.

### E4. Quarterly review of this backlog — S, trivial

Proposal: on each release-candidate pass (AC-019), mark proposals
done/superseded here, move accepted decisions into the specification
decision log, and delete completed rows so this file stays short.
