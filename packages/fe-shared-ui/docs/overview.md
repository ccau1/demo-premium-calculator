# `@demo/fe-shared-ui` Overview

## What lives here?

- Reusable, cross-platform React components
- Design tokens (colors, spacing, typography)
- Layout primitives (Stack, Box, Row, Column, etc.)

## Position in the Monorepo

```
┌─────────────┐     ┌─────────────┐
│     web     │     │    mobile   │
└──────┬──────┘     └──────┬──────┘
       │                   │
       └─────────┬─────────┘
                 │
        ┌────────▼────────┐
        │  fe-shared-ui   │  ← You are here
        │  (this package) │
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

## Consumers

- `packages/web`
- `packages/mobile`

## Internal Structure

```
fe-shared-ui/
├── src/
│   ├── components/     ← Component library
│   │   ├── Button/
│   │   ├── Stack/
│   │   ├── Text/
│   │   └── ...
│   ├── tokens/         ← Design tokens (colors, spacing, type)
│   ├── theme/          ← Theme provider & context
│   └── index.ts        ← Public API surface
├── docs/
├── AGENTS.md
└── DESIGN.md
```

## Design System

Components should align with the premium calculator brand: clean, minimal, and accessible.

## Adding Components

Place new components under `src/components/<ComponentName>/` with an index export.
