---
description: Run the full verification gate (spec §20)
---

Run the full gate and report pass/fail per step; never claim a skipped step passed:

!`npm run check`

Then run `npm run test:e2e`, and `npm run check:lighthouse` if the change is performance-sensitive. Summarize failures verbatim.
