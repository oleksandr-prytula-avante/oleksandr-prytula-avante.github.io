import assert from "node:assert/strict";
import { after, afterEach, before, test } from "node:test";

import { createServer, type ViteDevServer } from "vite";

import { ELocale } from "../../src/enums/i18n.ts";
import { ESection } from "../../src/enums/sections.ts";
import { LOCALE_STORAGE_KEY } from "../../src/constants/locale.ts";

// Utils import via the @root alias, so they are loaded through Vite SSR
// (same resolution as the app and contentIntegrity tests) instead of
// tsx's tsconfig-paths resolution.
let server: ViteDevServer;
let toDisplayText: (typeof import("../../src/utils/text.ts"))["toDisplayText"];
let splitPipeSeparatedText: (typeof import("../../src/utils/text.ts"))["splitPipeSeparatedText"];
let getSectionRevealClassName: (typeof import("../../src/utils/sectionReveal.ts"))["getSectionRevealClassName"];
let buildPeriodLabel: (typeof import("../../src/utils/time.ts"))["buildPeriodLabel"];
let getPreferredBrowserLocale: (typeof import("../../src/utils/locale.ts"))["getPreferredBrowserLocale"];
let getCurrentHash: (typeof import("../../src/utils/sections.ts"))["getCurrentHash"];
let isSectionHash: (typeof import("../../src/utils/sections.ts"))["isSectionHash"];
let toSectionHash: (typeof import("../../src/utils/sections.ts"))["toSectionHash"];

before(async () => {
  server = await createServer({
    appType: "custom",
    server: { hmr: false, middlewareMode: true, ws: false },
  });
  const [text, reveal, time, locale, sections] = await Promise.all([
    server.ssrLoadModule("/src/utils/text.ts"),
    server.ssrLoadModule("/src/utils/sectionReveal.ts"),
    server.ssrLoadModule("/src/utils/time.ts"),
    server.ssrLoadModule("/src/utils/locale.ts"),
    server.ssrLoadModule("/src/utils/sections.ts"),
  ]);
  ({ toDisplayText, splitPipeSeparatedText } = text);
  ({ getSectionRevealClassName } = reveal);
  ({ buildPeriodLabel } = time);
  ({ getPreferredBrowserLocale } = locale);
  ({ getCurrentHash, isSectionHash, toSectionHash } = sections);
});

after(async () => {
  await server.close();
});

// --- text -------------------------------------------------------------------

test("toDisplayText replaces em dashes with spaced en dashes only", () => {
  // Existing surrounding spaces are kept (HTML rendering collapses them).
  assert.equal(toDisplayText("a — b"), "a  –  b");
  assert.equal(toDisplayText("a—b"), "a – b");
  assert.equal(toDisplayText("a — b — c"), "a  –  b  –  c");
  assert.equal(toDisplayText("Full-Stack"), "Full-Stack");
  assert.equal(toDisplayText("no dash here"), "no dash here");
  assert.equal(toDisplayText(""), "");
});

test("splitPipeSeparatedText splits, trims, and drops empty parts", () => {
  assert.deepEqual(splitPipeSeparatedText("a | b | c"), ["a", "b", "c"]);
  assert.deepEqual(splitPipeSeparatedText("a|b"), ["a", "b"]);
  assert.deepEqual(splitPipeSeparatedText("  padded  "), ["padded"]);
  assert.deepEqual(splitPipeSeparatedText("a||b|"), ["a", "b"]);
  assert.deepEqual(splitPipeSeparatedText(""), []);
  assert.deepEqual(splitPipeSeparatedText(" | "), []);
});

// --- sections ---------------------------------------------------------------

test("toSectionHash prefixes the section id with #", () => {
  assert.equal(toSectionHash(ESection.About), "#about");
  assert.equal(toSectionHash(ESection.Experience), "#experience");
  assert.equal(toSectionHash(ESection.Projects), "#projects");
  assert.equal(toSectionHash(ESection.Education), "#education");
});

test("isSectionHash only accepts hashes from the valid list", () => {
  const valid = ["#about", "#experience"] as const;
  assert.equal(isSectionHash("#about", valid), true);
  assert.equal(isSectionHash("#projects", valid), false);
  assert.equal(isSectionHash("about", valid), false);
  assert.equal(isSectionHash("", valid), false);
});

test("getCurrentHash returns empty string without a window (SSR)", () => {
  assert.equal(getCurrentHash(), "");
});

test("getCurrentHash reads location.hash when a window exists", () => {
  stubWindow({ hash: "#projects" });
  assert.equal(getCurrentHash(), "#projects");
});

// --- sectionReveal -----------------------------------------------------------

test("getSectionRevealClassName covers animated/visible combinations", () => {
  const base = "flex h-full min-h-0 flex-col max-[1025px]:h-auto";

  assert.equal(
    getSectionRevealClassName(true, true),
    `${base} transition-all duration-500 ease-out translate-y-0 opacity-100`,
  );
  assert.equal(
    getSectionRevealClassName(true, false),
    `${base} transition-all duration-500 ease-out pointer-events-none opacity-0 min-[1025px]:translate-y-2`,
  );
  assert.equal(
    getSectionRevealClassName(false, true),
    `${base} translate-y-0 opacity-100`,
  );
  assert.equal(
    getSectionRevealClassName(false, false),
    `${base} pointer-events-none opacity-0`,
  );
});

// --- time --------------------------------------------------------------------

test("buildPeriodLabel formats range and inclusive duration", () => {
  assert.deepEqual(buildPeriodLabel("2020-04", "2026-10", "Present", "en"), {
    dateRange: "Apr 2020 – Oct 2026",
    duration: "6 yrs 7 mths",
  });
  assert.deepEqual(buildPeriodLabel("2020-04", "2020-04", "Present", "en"), {
    dateRange: "Apr 2020 – Apr 2020",
    duration: "1 mth",
  });
  assert.deepEqual(buildPeriodLabel("2019-04", "2020-03", "Present", "en"), {
    dateRange: "Apr 2019 – Mar 2020",
    duration: "1 yr",
  });
});

test("buildPeriodLabel clamps negative durations to zero months", () => {
  const label = buildPeriodLabel("2026-10", "2020-04", "Present", "en");
  assert.equal(label.duration, "0 mths");
});

test("buildPeriodLabel uses the present label and current month for open-ended ranges", () => {
  const now = new Date();
  const label = buildPeriodLabel("2020-01", null, "Present", "en");
  assert.match(label.dateRange, /– Present$/);

  const expectedMonths =
    (now.getFullYear() - 2020) * 12 + (now.getMonth() + 1 - 1) + 1;
  const expectedYears = Math.floor(expectedMonths / 12);
  const expectedRest = expectedMonths % 12;
  const expectedDuration = [
    expectedYears > 0 ? `${expectedYears} yrs` : "",
    expectedRest > 0 ? `${expectedRest} mths` : "",
  ]
    .filter(Boolean)
    .join(" ");
  assert.equal(label.duration, expectedDuration);
});

test("buildPeriodLabel maps the sp locale to Spanish formatting", () => {
  const label = buildPeriodLabel("2020-01", "2020-01", "Presente", "sp");
  assert.match(label.dateRange, /^ene 2020 – ene 2020$/);
});

test("buildPeriodLabel rejects invalid dates", () => {
  assert.throws(
    () => buildPeriodLabel("2020-13", null, "Present", "en"),
    /Invalid date format: 2020-13/,
  );
  assert.throws(
    () => buildPeriodLabel("2020-00", null, "Present", "en"),
    /Invalid date format: 2020-00/,
  );
  assert.throws(
    () => buildPeriodLabel("not-a-date", null, "Present", "en"),
    /Invalid date format: not-a-date/,
  );
  assert.throws(
    () => buildPeriodLabel("2020-01", "2020-13", "Present", "en"),
    /Invalid date format: 2020-13/,
  );
});

// --- locale ------------------------------------------------------------------

function stubWindow({
  search = "",
  stored = null,
  language = "en-US",
  hash = "",
}: {
  search?: string;
  stored?: string | null;
  language?: string;
  hash?: string;
}) {
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      location: { search, hash },
      localStorage: {
        getItem: (key: string) => (key === LOCALE_STORAGE_KEY ? stored : null),
      },
      navigator: { language },
    },
  });
}

afterEach(() => {
  delete (globalThis as { window?: unknown }).window;
});

test("getPreferredBrowserLocale defaults to English without a window (SSR)", () => {
  delete (globalThis as { window?: unknown }).window;
  assert.equal(getPreferredBrowserLocale(), ELocale.En);
});

test("getPreferredBrowserLocale prefers the ?lang= query over storage and navigator", () => {
  stubWindow({ search: "?lang=de", stored: ELocale.Ru, language: "en-US" });
  assert.equal(getPreferredBrowserLocale(), ELocale.De);
});

test("getPreferredBrowserLocale falls back to storage for invalid queries", () => {
  stubWindow({ search: "?lang=xx", stored: ELocale.Ru, language: "en-US" });
  assert.equal(getPreferredBrowserLocale(), ELocale.Ru);
});

test("getPreferredBrowserLocale falls back to navigator language", () => {
  stubWindow({ stored: "xx", language: "de-DE" });
  assert.equal(getPreferredBrowserLocale(), ELocale.De);
});

test("getPreferredBrowserLocale maps Spanish browser locales to sp", () => {
  stubWindow({ language: "es-ES" });
  assert.equal(getPreferredBrowserLocale(), ELocale.Sp);
});

test("getPreferredBrowserLocale defaults to English for unsupported languages", () => {
  stubWindow({ language: "fr-FR" });
  assert.equal(getPreferredBrowserLocale(), ELocale.En);
});
