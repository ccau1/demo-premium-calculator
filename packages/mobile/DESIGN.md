# Design Notes — `@demo/mobile`

## Mobile-First Considerations

- Touch targets should be at least 44×44 points
- Respect safe areas and notches via `SafeAreaView`
- Optimize for thumb-zone ergonomics on primary actions

## Navigation

- Use a clear hierarchy: Stack navigators for deep flows, Tabs for top-level sections
- Maintain consistent header styling across screens

## Styling

- Prefer flexbox layouts
- Use platform-appropriate shadows and elevations
- Respect system dark mode settings

### Units

- Use density-independent pixels (`dp` on Android, `pt` on iOS) or the platform's standard units.
- Do not use `rem` or `em` in React Native code. Shared UI components that abstract styling should convert web-centric `rem` values to platform-appropriate units internally.
- Base sizing should align with the 8-point grid (8, 16, 24, 32, 40, 48...) for consistency with the web design system.

## Shared Components

Import visual components from `fe-shared-ui` whenever possible. Override only when platform constraints require it.
