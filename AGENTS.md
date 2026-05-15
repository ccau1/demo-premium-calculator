# Agent Guidelines

This document defines how AI agents and automated tooling should interact with this project.

## Project Overview

This is a monorepo for a demo premium calculator application. It includes:

- **Web frontend** (`packages/web/`): Next.js-based web application
- **Mobile frontend** (`packages/mobile/`): React Native / Expo mobile application
- **Shared UI** (`packages/fe-shared-ui/`): Shared React UI components
- **Shared logic** (`packages/fe-shared/`): Shared frontend utilities, hooks, and business logic
- **Server** (`packages/server/`): Backend API server
- **Formate** (`packages/formate/`): Form handling and validation utilities

## Monorepo Structure

```
┌──────────────────────────────────────────────┐
│              Monorepo Root                   │
│         (pnpm workspaces + Turbo)            │
└──────────────┬───────────────────────────────┘
               │
    ┌──────────┼──────────┬──────────┐
    │          │          │          │
┌───▼───┐ ┌────▼────┐ ┌───▼───┐ ┌───▼────┐
│  web  │ │ mobile  │ │server │ │formate │
└───┬───┘ └────┬────┘ └───┬───┘ └───┬────┘
    │          │          │         │
    └────┬─────┘          │         │
         │                │         │
    ┌────▼────────────────┴────┐    │
    │      fe-shared-ui        │    │
    │   (shared components)    │    │
    └────┬─────────────────────┘    │
         │                          │
    ┌────▼──────────────────────────┴────┐
    │           fe-shared                │
    │    (hooks, utils, types)           │
    └────────────────────────────────────┘
```

- Uses **pnpm** workspaces with **Turborepo** for task orchestration
- All packages live under `packages/`
- Root-level scripts are defined in `package.json` and `turbo.json`

## Agent Workflow

### Before Making Changes

1. Read the relevant `AGENTS.md` in the target package directory for package-specific rules
2. Read the relevant `DESIGN.md` if modifying frontend packages
3. Check `docs/` for architectural decisions and development guidelines
4. Prefer minimal, focused changes over large refactors

### Code Style

- Follow existing patterns in the codebase
- Do not introduce new dependencies without explicit approval
- Keep changes scoped to the requested task
- Write or update tests when modifying logic

### Documentation

- Update relevant `docs/` or `DESIGN.md` files when making architectural changes
- Document new conventions in the appropriate `AGENTS.md`

## Key Directories

| Path | Purpose |
|------|---------|
| `docs/` | Holistic project documentation |
| `packages/*/docs/` | Package-specific documentation |
| `packages/*/{AGENTS,DESIGN}.md` | Package-specific agent & design guidelines |
