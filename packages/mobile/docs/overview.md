# `@demo/mobile` Overview

## What lives here?

- React Native / Expo application entry point
- Screen components and navigation setup
- Mobile-specific assets and configuration

## Position in the Monorepo

```
┌─────────────┐     ┌─────────────┐
│     web     │     │    mobile   │
│             │     │  (this pkg) │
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
mobile/
├── src/
│   ├── navigation/     ← React Navigation setup
│   ├── screens/        ← Screen components
│   ├── components/     ← Mobile-only components
│   ├── assets/         ← Images, fonts, etc.
│   └── App.tsx         ← Entry point
├── docs/
├── AGENTS.md
└── DESIGN.md
```

- Screens consume shared UI and logic from `fe-shared-ui` and `fe-shared`
- Navigation is handled by React Navigation
- State management (if any) is shared via `fe-shared`

## Development

```bash
pnpm --filter mobile start
```

See the root `Makefile` for iOS simulator helpers.
