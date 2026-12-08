import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { after, before, test } from "node:test";

import { createServer, type ViteDevServer } from "vite";

// Components are loaded through Vite SSR (same JSX transform as the app);
// tsx alone compiles them with the classic runtime in this repo setup.
let server: ViteDevServer;
let TextWithLinks: (typeof import("../../src/components/TextWithLinks.tsx"))["TextWithLinks"];
let PipeSeparatedText: (typeof import("../../src/components/PipeSeparatedText.tsx"))["PipeSeparatedText"];

before(async () => {
  server = await createServer({
    appType: "custom",
    server: { hmr: false, middlewareMode: true, ws: false },
  });
  const [links, pipes] = await Promise.all([
    server.ssrLoadModule("/src/components/TextWithLinks.tsx"),
    server.ssrLoadModule("/src/components/PipeSeparatedText.tsx"),
  ]);
  ({ TextWithLinks } = links);
  ({ PipeSeparatedText } = pipes);
});

after(async () => {
  await server.close();
});

test("TextWithLinks renders URLs as external links and plain text as spans", () => {
  const html = renderToString(
    createElement(TextWithLinks, {
      value: "See https://example.com/path details now",
    }),
  );

  assert.match(html, /<a[^>]*href="https:\/\/example\.com\/path"/);
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noreferrer"/);
  assert.match(html, /See/);
  assert.match(html, /details now/);
});

test("TextWithLinks keeps text without URLs as plain spans", () => {
  const html = renderToString(
    createElement(TextWithLinks, { value: "plain text only" }),
  );

  assert.doesNotMatch(html, /<a /);
  assert.match(html, /plain text only/);
});

test("PipeSeparatedText renders every part separated by pipe separators", () => {
  const html = renderToString(
    createElement(PipeSeparatedText, { value: "Alpha | Beta | Gamma" }),
  );

  assert.match(html, /Alpha/);
  assert.match(html, /Beta/);
  assert.match(html, /Gamma/);
  // Two separators between three parts.
  assert.equal((html.match(/aria-hidden/g) ?? []).length >= 2, true);
});
