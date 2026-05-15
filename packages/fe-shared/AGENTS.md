# Agent Guidelines — `@demo/fe-shared`

## Purpose

Shared frontend utilities, hooks, types, and business logic consumed by both web and mobile applications.

## Rules

- This package must **never** depend on platform-specific APIs (e.g., `window`, `document`, React Native modules)
- Keep functions pure and testable
- Export everything through a central index to simplify imports
- Document complex hooks with JSDoc comments

## Adding New Code

1. Place utilities in `src/utils/`, hooks in `src/hooks/`, types in `src/types/`
2. Write unit tests alongside source files
3. Update the package `docs/` if the change affects consumers
