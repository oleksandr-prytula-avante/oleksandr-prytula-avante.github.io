import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

// Dead-code guard: fails on named exports that nothing references and on
// translation keys that no component/constant uses. Word-match based
// (same heuristic as the audits that found the last dead exports), so
// dynamically constructed names may need a manual look before removal.
function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) out.push(...walk(path));
    else out.push(path);
  }
  return out;
}

const srcFiles = walk("src").filter((file) => /\.tsx?$/.test(file));
const sources = new Map(
  srcFiles.map((file) => [file, readFileSync(file, "utf8")]),
);
const corpus = [
  ...sources.values(),
  readFileSync("index.html", "utf8"),
  ...walk("tests")
    .filter((file) => file.endsWith(".ts"))
    .map((file) => readFileSync(file, "utf8")),
].join("\n");

const failures = [];

for (const [file, code] of sources) {
  const names = new Set();
  for (const match of code.matchAll(
    /export\s+(?:const|let|var|function|class|type|interface|enum)\s+([A-Za-z_$][\w$]*)/g,
  )) {
    names.add(match[1]);
  }
  for (const match of code.matchAll(/export\s*\{([^}]+)\}/g)) {
    for (const part of match[1].split(",")) {
      const name = part
        .trim()
        .split(/\s+as\s+/)
        .pop()
        .trim()
        .replace(/^type\s+/, "");
      if (name) names.add(name);
    }
  }

  for (const name of names) {
    const wordPattern = new RegExp(`\\b${name}\\b`, "g");
    const uses = (corpus.match(wordPattern) ?? []).length;
    const selfUses = (code.match(wordPattern) ?? []).length;
    if (uses - selfUses <= 0) {
      failures.push(`${file}: unused export ${name}`);
    }
  }
}

// Translation keys: referenced outside the enum definition and the
// locale dictionaries themselves.
const enumCode = sources.get("src/enums/i18n.ts") ?? "";
const usageCode = [...sources.entries()]
  .filter(
    ([file]) =>
      file !== "src/enums/i18n.ts" &&
      !file.startsWith("src/i18n/locales/") &&
      file !== "src/i18n/translations.ts",
  )
  .map(([, code]) => code)
  .join("\n");

// Only the ETranslationKey enum (the ELocale block above it is values,
// not translation keys).
const translationEnumCode = enumCode.slice(
  enumCode.indexOf("enum ETranslationKey"),
);

for (const match of translationEnumCode.matchAll(
  /^\s+([A-Z][A-Za-z0-9]*)\s*=/gm,
)) {
  const member = match[1];
  if (!usageCode.includes(`ETranslationKey.${member}`)) {
    failures.push(`src/enums/i18n.ts: unused translation key ${member}`);
  }
}

if (failures.length > 0) {
  console.error(`Unused code found:\n${failures.join("\n")}`);
  process.exitCode = 1;
} else {
  console.log("No unused exports or translation keys found.");
}
