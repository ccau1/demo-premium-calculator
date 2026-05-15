# Agent Guidelines — `@demo/mobile`

## Purpose

React Native / Expo mobile application for the premium calculator.

## Rules

- Follow Expo and React Native best practices
- Use shared packages (`fe-shared`, `fe-shared-ui`, `formate`) instead of duplicating logic
- Keep navigation configuration centralized
- Platform-specific code should live in `.ios.` or `.android.` files, or use the `Platform` API

## Adding New Screens

1. Add the screen component under `src/screens/`
2. Register the route in the navigation configuration
3. If the screen requires new API endpoints, coordinate with `packages/server`
