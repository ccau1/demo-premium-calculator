# `@demo/fe-shared` Overview

## What lives here?

- Cross-platform React hooks
- Utility functions (formatting, calculations, validators)
- Shared TypeScript types and interfaces
- Business logic that is UI-agnostic

## Position in the Monorepo

```
┌─────────────┐     ┌─────────────┐
│     web     │     │    mobile   │
└──────┬──────┘     └──────┬──────┘
       │                   │
       └─────────┬─────────┘
                 │
        ┌────────▼────────┐
        │  fe-shared-ui   │
        └────────┬────────┘
                 │
        ┌────────▼────────┐
        │   fe-shared     │  ← You are here
        │  (this package) │
        └────────┬────────┘
                 │
        ┌────────▼────────┐
        │    formate      │
        └─────────────────┘
```

## Consumers

- `packages/web`
- `packages/mobile`
- `packages/fe-shared-ui`

## Internal Structure

```
fe-shared/
├── src/
│   ├── hooks/       ← Reusable React hooks
│   ├── utils/       ← Pure helper functions
│   ├── types/       ← Shared TypeScript definitions
│   └── index.ts     ← Public API surface
├── docs/
└── AGENTS.md
```

## Key Modules

| Module | Purpose |
|--------|---------|
| `utils/` | Pure helper functions |
| `hooks/` | Reusable React hooks |
| `types/` | Shared TypeScript definitions |
