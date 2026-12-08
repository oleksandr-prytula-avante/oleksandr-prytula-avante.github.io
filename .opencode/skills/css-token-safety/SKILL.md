---
name: CSS Token Safety
description: Safely remove or rename CSS classes and custom properties in this repo. Use before deleting/editing shared styles in src/main.css or component CSS.
---

# CSS token/class safety

This codebase splits styles between `src/main.css` (shared tokens and
utilities) and component stylesheets. Component CSS consumes tokens
defined in `main.css`, so a class that looks dead in its own file may be
load-bearing elsewhere — deleting `--line-gradient-vertical` beside a
dead utility class once silently erased the timeline rail
(`background: var(--line-gradient-vertical)` became `none`).

## Before deleting or renaming anything

1. Grep **all** stylesheets and TSX for the class/variable name,
   including dynamically constructed names (template literals like
   `` `timeline-row--${variant}` `` keep otherwise-unreferenced classes
   alive).
2. Run `npm run check:css-refs` — it fails on any `var(--token)` without
   a definition (CSS or inline-style keys in TSX).
3. For suspected-dead classes, write a quick audit: collect class names
   defined in CSS, subtract names appearing in TSX/TS/HTML/tests, then
   manually verify each candidate (dynamic construction, print media,
   forced-colors, `:hover` state classes added by JS).
4. After deletion, rebuild and take a screenshot of every surface that
   used the shared stylesheet (hero, timeline, menu, dialogs) — visual
   disappearance is silent in tests unless geometry is asserted.

## Tailwind arbitrary-value rules

- No literal spaces inside brackets: use underscores in `calc()`/`max()`
  (`pb-[max(2.5rem,calc(2.5rem_+_env(safe-area-inset-bottom)))]`).
  A spaced arbitrary value generates no CSS and fails silently.
- Shared control styling lives in `.compact-control` in `src/main.css`;
  reuse it instead of re-inventing button classes in JSX.
- Unlayered component CSS beats Tailwind's layered utilities on equal
  specificity — this is why `.control-label` hover color wins over
  component hover rules in some places. Measure computed styles in the
  browser instead of assuming from the stylesheet text.
