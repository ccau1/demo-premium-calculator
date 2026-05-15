# `@demo/server` Overview

## What lives here?

- HTTP API server and route handlers
- Business logic services
- Data access layer and external integrations

## Position in the Monorepo

```
┌─────────────┐     ┌─────────────┐
│     web     │     │    mobile   │
└──────┬──────┘     └──────┬──────┘
       │                   │
       └─────────┬─────────┘
                 │
                 ▼
        ┌─────────────────┐
        │     server      │  ← You are here
        │  (this package) │
        └────────┬────────┘
                 │
        ┌────────▼────────┐
        │  Database /     │
        │  External APIs  │
        └─────────────────┘
```

## Internal Structure

```
server/
├── src/
│   ├── routes/         ← HTTP route definitions
│   ├── controllers/    ← Request/response handling
│   ├── services/       ← Business logic
│   ├── repositories/   ← Data access layer
│   ├── middleware/     ← Auth, logging, error handling
│   └── index.ts        ← Server entry point
├── docs/
└── AGENTS.md
```

## Architecture

```
Request
   │
   ▼
┌─────────────┐
│   Routes    │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Controllers │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Services   │  ← Business Logic
└──────┬──────┘
       │
       ▼
┌─────────────┐    ┌─────────────────┐
│Repositories │───▶│  Database /     │
│             │    │  External APIs  │
└─────────────┘    └─────────────────┘
```

- Controllers handle HTTP concerns (request/response)
- Services contain business logic
- Repositories / data access handle persistence

## API Consumers

- `packages/web`
- `packages/mobile`

## Development

```bash
pnpm --filter server dev
```

## Testing

Run server-specific tests with:

```bash
pnpm --filter server test
```
