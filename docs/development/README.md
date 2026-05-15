# Development Guidelines

## Code Standards

- All code is written in **TypeScript**
- Prefer functional components and hooks in React code
- Use strict typing; avoid `any` where possible

## Git Workflow

- Use feature branches
- Keep commits focused and atomic
- Write meaningful commit messages

## Testing

- Unit tests for utilities and hooks
- Integration tests for API endpoints
- E2E tests for critical user flows (web)

## Adding a New Package

1. Create the directory under `packages/`
2. Add a `package.json` with the `@demo/` scope
3. Add `AGENTS.md` and `docs/` to the package root
4. Reference the new package in `pnpm-workspace.yaml` if needed
5. Update root documentation if the package is part of the core architecture

## Environment Variables

- Use `.env.local` for local overrides (do not commit)
- Document required variables in package `docs/`
