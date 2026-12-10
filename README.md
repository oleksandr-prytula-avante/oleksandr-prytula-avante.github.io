# Resume website

Responsive resume website built with React, TypeScript, Tailwind CSS, and Vite.

## Documentation

- [Documentation index](docs/README.md)
- [Product and visual specification](docs/product/SITE_SPECIFICATION.md)
- [Repository structure](docs/architecture/PROJECT_STRUCTURE.md)
- [Shared AI-agent instructions](docs/agents/AI_INSTRUCTIONS.md)

AI tools should enter through the root discovery file intended for them:
`AGENTS.md`, `CLAUDE.md`, or `OLLAMA.md`.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run build:pages   # production build used by GitHub Pages (SSR + prerender)
npm run preview
```

## Verify

```bash
npm run check
```

`npm run check` aggregates format, lint, unit tests, the Pages build,
asset and budget checks, CSS-reference and unused-export guards, and
diff-whitespace checking.

For UI/CSS/runtime changes also run `npm run test:e2e` (long-running,
cross-browser), and `npm run check:lighthouse` for performance-sensitive
changes. See the definition of done in
`docs/product/SITE_SPECIFICATION.md` §20.

## Deploy (GitHub Pages)

This repo includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Push to the `main` branch.
2. In GitHub: Settings → Pages → set "Build and deployment" to "GitHub Actions".
