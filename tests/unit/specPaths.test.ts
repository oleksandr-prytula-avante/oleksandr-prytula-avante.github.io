import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

// Guard against documentation drift: every backticked repository path in
// the specification and structure docs must exist on disk. Paths with
// globs or placeholders are skipped.
const DOCS = [
  "docs/product/SITE_SPECIFICATION.md",
  "docs/architecture/PROJECT_STRUCTURE.md",
  "docs/agents/AI_INSTRUCTIONS.md",
  "docs/agents/CODING_RULES.md",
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

test("AC ids referenced by test names exist in the specification", () => {
  const spec = readFileSync("docs/product/SITE_SPECIFICATION.md", "utf8");
  const defined = new Set(
    [...spec.matchAll(/###\s+(AC-\d+)\s*—/g)].map((match) => match[1]),
  );
  assert.ok(defined.size > 0, "no AC headings found in the specification");

  const referenced = new Set<string>();
  const testFiles = readdirSync("tests", { recursive: true })
    .map(String)
    .filter((file) => file.endsWith(".ts"));

  for (const file of testFiles) {
    const text = readFileSync(`tests/${file}`, "utf8");
    for (const match of text.matchAll(/test\("([^"]+)"/g)) {
      const acId = match[1].match(/AC-\d+/);
      if (acId) referenced.add(acId[0]);
    }
  }

  assert.deepEqual(
    [...referenced].filter((id) => !defined.has(id)),
    [],
  );
});
