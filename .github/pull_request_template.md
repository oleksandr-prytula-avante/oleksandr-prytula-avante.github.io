## What changed

<!-- One or two sentences. Link the spec section(s) affected, e.g. §7, AC-005. -->

## Verification

- [ ] `npm run check` passes (format, lint, unit tests, Pages build, asset/budget/CSS-reference checks)
- [ ] `npm run test:e2e` passes when UI/CSS/runtime code changed
- [ ] `npm run check:lighthouse` passes when performance-sensitive code changed
- [ ] Visual change reviewed at the relevant viewports (spec §16 matrix; minimum 390×844, 768×1024, 1024/1025px boundary, 1440×900 when affected)
- [ ] Snapshot baselines updated only after reviewing the rendered change (`npm run test:e2e:update`)
- [ ] Specification updated in the same change; major decisions recorded in the decision log (§22)

## Notes

<!-- Anything reviewers/agents should not "restore" later, known limitations, or commands that could not be run and why. -->
