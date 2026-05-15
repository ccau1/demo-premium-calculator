# `@demo/web` Overview

## What lives here?

- Next.js application entry point
- Page components and route definitions
- Web-specific assets and configuration

## Position in the Monorepo

```
┌─────────────┐     ┌─────────────┐
│     web     │     │    mobile   │
│ (this pkg)  │     │             │
└──────┬──────┘     └──────┬──────┘
       │                   │
       └─────────┬─────────┘
                 │
        ┌────────▼────────┐
        │  fe-shared-ui   │
        └────────┬────────┘
                 │
        ┌────────▼────────┐
        │   fe-shared     │
        └────────┬────────┘
                 │
        ┌────────▼────────┐
        │    formate      │
        └─────────────────┘
```

## Architecture

```
web/
├── src/
│   ├── app/            ← Next.js App Router pages
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── ...
│   ├── components/     ← Web-only components
│   ├── styles/         ← Global styles, CSS variables
│   └── lib/            ← Web-specific utilities
├── public/             ← Static assets
├── docs/
├── AGENTS.md
└── DESIGN.md
```

- Pages consume shared UI and logic from `fe-shared-ui` and `fe-shared`
- Server-side logic (if any) lives alongside pages or in API routes
- Static assets are served from `public/`

## Development

```bash
pnpm --filter web dev
```

## Build

```bash
pnpm --filter web build
```
