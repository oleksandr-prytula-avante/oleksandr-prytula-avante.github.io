---
name: Spec Maintenance
description: Keep docs/product/SITE_SPECIFICATION.md and the architecture docs accurate when behavior, layout, files, or scripts change. Use alongside any behavior-changing edit.
---

# Spec maintenance

The specification is the source of truth; code that contradicts it is a
bug in one of the two, and the fix lands in the same change (AI
instructions rule 9).

## When behavior changes intentionally

1. Update the affected spec section(s) in the same commit — layout,
   flows, styles, commands, file maps.
2. Append a dated entry to the decision log (§22, newest first) when a
   decision might otherwise be "restored" by a future agent.
3. Update the acceptance-criteria traceability table (§15) if test
   evidence changed: move covered items from "remaining verification"
   into the evidence column.
4. De-duplicate instead of copying: versions live in `package.json`,
   values live in code/constants. The spec keeps constraints, contracts,
   and rationale — not literal copies that drift (this already caused
   stale file paths once; they're now guarded by
   `tests/unit/specPaths.test.ts`).
5. If tests gained AC-prefixed names, every referenced AC id must exist
   as a `### AC-NNN` heading in §15 (guarded by unit test).

## File moves/renames

Per `docs/architecture/PROJECT_STRUCTURE.md`: update every root
discovery adapter if an authoritative doc moves, update `README.md` and
`docs/README.md`, search the repo for the old path, run the full gate,
and check CI/scripts references. The spec-paths unit test catches most
missed references in the three canonical docs.

## Adding a script or command

- Add it to `package.json` scripts and to the §2 command list.
- If it belongs to the §20 gate, add it to `npm run check` and to the CI
  quality job.
- New tests: prefix names with the AC id they cover where one exists.

## Verify before finishing

```bash
npm run check       # format, lint, unit, Pages build, assets, budgets, CSS refs, diff
npm run test:e2e    # when UI/runtime changed
```

Report any command that could not be run instead of claiming it passed.
