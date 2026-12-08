# AI contributor instructions

These instructions apply to every coding agent working in this repository,
including Codex, Claude, and locally hosted/Ollama-based agents.

## Required startup reading

Before inspecting or changing code, read this file and then read
`docs/product/SITE_SPECIFICATION.md` in full. Read
`docs/architecture/PROJECT_STRUCTURE.md` before adding, moving, or renaming
files. The specification is the source of truth for layout, responsive
behavior, visual composition, accessibility, and verification. Do not infer
intended behavior from a broken screenshot or from the current implementation
when it conflicts with the specification.

## Task routing (read these specification sections first)

| Task                                 | Sections                        |
| ------------------------------------ | ------------------------------- |
| Hero, typing, CTA                    | 7, 8                            |
| Skill tags                           | 8                               |
| About / Profile                      | 9                               |
| Timeline, Experience, Education      | 10                              |
| Projects, gallery, screenshot dialog | 11, 14                          |
| Scenery, header, UFO, mobile menu    | 4, 6, 12, 21 + invariants below |
| Locale, translations, metadata       | 13, 15 (AC-011, AC-015, AC-018) |
| Visual change sign-off               | 15, 16, 20                      |

## Verification cheat sheet

Authoritative definition of done: specification §20. Minimum gate for most
changes:

```bash
npm run format:check
npm run lint
npm test
npm run build:pages
npm run check:assets
npm run check:budgets
git diff --check
```

Add `npm run test:e2e` for UI/CSS/runtime changes and
`npm run check:lighthouse` for performance-sensitive changes. Report any
command that could not be run instead of claiming it passed.

## Working rules

1. Preserve unrelated user changes. Check the working tree before editing and
   never discard modifications you did not create.
2. Treat the 1025px boundary as coordinated behavior across TypeScript media
   queries, CSS, Tailwind classes, tests, and documentation.
3. For scenery or header work, read sections 4, 6, and 21 of the specification
   before editing. Mobile-header and open-menu parity is a hard invariant.
4. Do not duplicate, mirror, rasterize, or replace the authored sky, comet,
   nebula, mountain, logo, or UFO assets to hide a positioning bug.
5. Do not approve a visual fix from a single viewport. At minimum verify
   390×844, 844×390, 768×1024, 1024×768, 1025×768, and 1440×900 when the affected
   breakpoint or scenery can be visible there.
6. Compare closed and open mobile-menu states. The logo, sky crop, comet, and
   UFO must not jump, shift, mirror, duplicate, or change stacking order.
7. Prefer automated geometry/style assertions plus screenshots. Disable
   decorative motion when comparing element positions.
8. Run the relevant tests and the validation commands listed in the
   specification before declaring the task complete. Report any command that
   could not be run.
9. When behavior changes intentionally, update the specification in the same
   change so future agents do not restore obsolete behavior. Record major
   decisions in the specification decision log (§22).
10. Never make a check pass by fiat: do not run `test:e2e:update`, relax
    Lighthouse/budget thresholds, or edit baselines without reviewing the
    rendered change first (see specification §15–§17 and §21.6).
11. When removing a CSS class or custom property, grep every stylesheet
    for usages first: component CSS consumes shared tokens from
    `src/main.css`, and a token defined beside a dead utility class may
    still be load-bearing elsewhere (e.g. the timeline rail gradient).

## Current mobile-header invariants

- The header is 96px tall below 1025px.
- The sky scene is viewport-wide and clipped by its header owner.
- Only the authored half of `night-sky.svg` is visible; the mirrored extension
  must not produce a second or reversed comet.
- Foreground content is above the scenery.
- The closed header and open menu header have matching viewport-relative
  geometry and no landscape-only top offset.
- There is exactly one mobile UFO. It remains in the upper header when the menu
  opens; the lower menu scene contains mountains only.
- The dialog and scenery create no horizontal overflow.

If a requested change conflicts with these rules, follow the user's explicit
request and update both this file and the site specification to record the new
decision.
