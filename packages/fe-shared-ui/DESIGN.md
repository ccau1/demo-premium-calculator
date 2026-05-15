# Design Notes — `@demo/fe-shared-ui`

## Design System

### Tokens

- **Colors**: Define in a central theme object. Avoid hard-coding hex values in components.
- **Spacing**: Use a 4px or 8px baseline grid. Express spacing tokens in `rem` on web and platform-appropriate units on mobile.
- **Typography**: Scale based on rem units for web; use platform-appropriate units for mobile.

### Breakpoints

Shared UI components must be responsive. When a component needs layout changes across screen sizes:

| Name | Width |
|------|-------|
| `sm` | 640px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |
| `2xl` | 1536px |

**Rules:**
- Build components mobile-first: default styles target the smallest viewport.
- Use `min-width` media queries to enhance layouts for larger screens.
- Do not hard-code breakpoint values inside components; import them from the design token system.
- For cross-platform components, handle responsive behavior in the web layer (e.g., via CSS) and keep the mobile implementation flex-based.

### Units

- **Web**: Use `rem` for all scalable dimensions (font sizes, spacing, component widths). Use `px` only for borders, hairlines, and media query breakpoints.
- **Mobile**: Use density-independent pixels (dp/pt) or the platform's standard units.
- **Base assumption**: `1rem = 16px` on the web. Maintain this assumption across all shared tokens.

### Component Patterns

- **Primitives**: `Box`, `Stack`, `Text`, `Button`
- **Compositions**: Combine primitives into domain-specific components (e.g., `PremiumCard`)
- **Theming**: Support light/dark modes via a theme provider if applicable

### Accessibility

- All interactive components must be keyboard-navigable on web
- Respect platform accessibility props (e.g., `accessibilityLabel` on mobile)
- Maintain WCAG AA contrast ratios

### Styling Approach

- Use CSS-in-JS or utility classes depending on the project's existing setup
- Avoid inline styles for anything beyond dynamic calculations
