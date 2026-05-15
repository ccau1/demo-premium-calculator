# Agent Guidelines — `@demo/web`

## Purpose

Next.js web application for the premium calculator.

## Rules

- Use App Router conventions if the project is on Next.js 13+
- Prefer Server Components by default; use Client Components only when interactivity is needed
- Use shared packages (`fe-shared`, `fe-shared-ui`, `formate`) instead of duplicating logic
- Keep API calls centralized in a service layer or via shared hooks

## Adding New Pages

1. Add the route under `src/app/` (App Router) or `src/pages/` (Pages Router)
2. Reuse shared UI components before writing one-off components
3. Update `DESIGN.md` if the page introduces new layout patterns
