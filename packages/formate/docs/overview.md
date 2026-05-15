# `@demo/formate` Overview

## What lives here?

- Form validation schemas and rules
- Serialization / deserialization helpers for form data
- Adapters for form libraries (if applicable)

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
        │   fe-shared     │
        └────────┬────────┘
                 │
        ┌────────▼────────┐
        │    formate      │  ← You are here
        │  (this package) │
        └─────────────────┘
```

## Internal Structure

```
formate/
├── src/
│   ├── validators/     ← Individual validation rules
│   ├── schemas/        ← Composed validation schemas
│   ├── adapters/       ← Form library adapters (optional)
│   └── index.ts        ← Public API surface
├── docs/
├── AGENTS.md
└── DESIGN.md
```

## Consumers

- `packages/web`
- `packages/mobile`
- `packages/fe-shared`

## Validation Philosophy

Validation should be declarative, composable, and type-safe. Prefer schema-based definitions over imperative checks.
