import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

// Guard against documentation drift: every backticked repository path in
// the specification and structure docs must exist on disk. Paths with
// globs or placeholders are skipped.
const DOCS = [
  "docs/product/SITE_SPECIFICATION.md",
  "docs/architecture/PROJECT_STRUCTURE.md",
  "docs/agents/AI_INSTRUCTIONS.md",
];

const PATH_TOKEN = /`((?:src|tests|scripts|public|docs|\.github)\/[^`\s]+)`/g;
const FILE_EXTENSION = /\.[a-z0-9]+$/i;

test("documentation references to repository files exist", () => {
  const missing: string[] = [];

  for (const doc of DOCS) {
    // Historical references in a decision log legitimately name removed
    // files; only the current-state body of each document is guarded.
    const text = readFileSync(doc, "utf8").split(/\n## .*decision log/i)[0];

    for (const match of text.matchAll(PATH_TOKEN)) {
      const token = match[1];

      if (
        token.includes("*") ||
        token.includes("<") ||
        token.includes("{") ||
        !FILE_EXTENSION.test(token)
      ) {
        continue;
      }

      if (!existsSync(token)) {
        missing.push(`${doc}: ${token}`);
      }
    }
  }

  assert.deepEqual(missing, []);
});
