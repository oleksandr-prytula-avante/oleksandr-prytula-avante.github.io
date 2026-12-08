import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

// Guard against the "deleted token" incident class: a CSS custom property
// removed from its definition site while component stylesheets elsewhere
// still consume it via var(--token), silently dropping declarations
// (e.g. the timeline rail gradient). Fails when a var() reference without
// a fallback has no definition in any stylesheet or inline style.

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) out.push(...walk(path));
    else out.push(path);
  }
  return out;
}

const files = walk("src");
const definitions = new Set();
const usages = new Map();

for (const file of files) {
  const source = readFileSync(file, "utf8");

  if (file.endsWith(".css")) {
    for (const match of source.matchAll(/(--[\w-]+)\s*:/g)) {
      definitions.add(match[1]);
    }
  }

  if (file.endsWith(".ts") || file.endsWith(".tsx")) {
    // Inline style custom properties: { "--token-name": value }
    for (const match of source.matchAll(/["'](--[\w-]+)["']\s*:/g)) {
      definitions.add(match[1]);
    }
  }

  for (const match of source.matchAll(/var\((--[\w-]+)(\s*,|\s*\))/g)) {
    const [, name, terminator] = match;
    if (terminator.includes(",")) continue; // has a fallback value
    if (!usages.has(name)) usages.set(name, new Set());
    usages.get(name).add(file);
  }
}

const missing = [...usages.entries()].filter(
  ([name]) => !definitions.has(name),
);

if (missing.length > 0) {
  console.error("CSS custom properties used but never defined:");
  for (const [name, files] of missing) {
    console.error(`  ${name} used in: ${[...files].join(", ")}`);
  }
  process.exitCode = 1;
} else {
  console.log(
    `Verified ${usages.size} referenced CSS custom properties are defined.`,
  );
}
