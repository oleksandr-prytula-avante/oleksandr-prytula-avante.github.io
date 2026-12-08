---
name: Visual QA
description: Verify visual/layout changes in this repo with measurements and screenshots across viewports and browsers. Use for any UI/CSS/scenery change before claiming it looks right.
---

# Visual QA (resume site)

## Principles

- **Measure, don't eyeball.** Layout disputes are settled with
  `getBoundingClientRect()` numbers sampled in the browser (like the
  10px toolkit-heading jump and the 26px UFO jump found this way),
  not by squinting at screenshots.
- **Poll, don't sleep.** For animations/transitions/scroll settling use
  `expect.poll` on the measured value. Fixed `waitForTimeout` sleeps are
  flaky under parallel load (WebKit deep-link scroll restoration).
- **Never approve from one viewport.** Minimum matrix (spec §16/§21.6):
  390×844, 844×390, 768×1024, 1024×768, 1025×768, 1440×900; scenery also
  1920×1080 and 200% zoom. Check the 1024/1025 boundary explicitly.
- **Disable decorative motion when comparing geometry**
  (`prefers-reduced-motion` emulation) — UFO drift/departures otherwise
  create false mismatches.
- **Snapshot discipline:** run e2e first, inspect actuals/diffs, update
  baselines only after visual review (`npm run test:e2e:update`), then
  re-run without update to confirm green.

## Environment quirks

- Playwright config sets `reducedMotion: "reduce"` globally: typing is
  disabled and CSS animations are off in e2e — good for stable geometry,
  but tests that need real animation must opt back in with
  `page.emulateMedia({ reducedMotion: "no-preference" })`.
- `animations: "disabled"` in screenshots still allows inline
  `animation-delay` to matter — for phase-synced animations (UFO), the
  language of comparison is rects under reduced motion.
- `reuseExistingServer` may serve a stale `dist/` on port 4173 during
  manual checks. Rebuild first; kill stale listeners with
  `lsof -ti:4173 | xargs kill` when measurements look wrong.
- Throwaway node scripts must live in the repo root to resolve
  `@playwright/test`; delete them afterwards. Or use
  `scripts/visual-check.mjs` (captures the standard matrix to a temp dir).

## Workflow

1. `npm run build` (or `build:pages` for prerender checks), start
   preview on 4173.
2. Capture/measure per the matrix above; sample rects over time for
   animation-adjacent elements (typing headings, reveals, UFO).
3. Compare closed vs. open mobile-menu states for anything in the
   header/scenery (spec §21.3.1 parity contract).
4. Run the targeted e2e tests, then the full suite
   (`npm run test:e2e`), then `npm run check`.
5. Kill the preview server and delete scratch scripts when done.
