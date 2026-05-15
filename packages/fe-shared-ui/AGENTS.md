# Agent Guidelines — `@demo/fe-shared-ui`

## Purpose

Shared React UI components used by both web and mobile frontends.

## Rules

- Components must be cross-platform compatible (web + React Native)
- Keep styling consistent with the design system
- Do not import platform-specific modules (e.g., `next/image`, `react-native` directly)
- Prefer composition over configuration props
- Document component props with TypeScript interfaces and JSDoc

## Adding New Components

1. Create the component in `src/components/<ComponentName>/`
2. Include a story or demo file if the project supports it
3. Export from `src/index.ts`
4. Update `DESIGN.md` if introducing new patterns or tokens
