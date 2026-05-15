# Design Notes — `@demo/web`

## Web-First Considerations

- Design for responsive breakpoints: mobile, tablet, desktop
- Use semantic HTML and accessible landmarks
- Optimize for Core Web Vitals (LCP, CLS, INP)

## Routing

- Follow Next.js file-based routing conventions
- Keep layout components (`layout.tsx`) lean; delegate to shared UI

## Styling

### Breakpoints

Define and consume breakpoints consistently. Use a mobile-first approach:

| Name | Width | Usage |
|------|-------|-------|
| `sm` | 640px | Large phones, small tablets |
| `md` | 768px | Tablets |
| `lg` | 1024px | Small laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Large screens |

**Rules:**
- Always write base styles for mobile first, then use `min-width` media queries to enhance for larger screens.
- Do not target specific devices (e.g., iPhone 14). Use the named breakpoints above.
- When using Tailwind, rely on its built-in breakpoint prefixes (`sm:`, `md:`, `lg:`, etc.).
- When using CSS-in-JS or CSS Modules, reference the same breakpoint values via design tokens.

### Units

- **Rem for everything scalable**: Use `rem` for font sizes, margins, paddings, and most lengths. This respects the user's browser font-size preferences and improves accessibility.
- **Px for fixed constraints**: Use `px` only for things that should not scale, such as border widths, minimum touch targets (but use `rem` for spacing around them), or media query breakpoints.
- **Base font size**: The root font size should be `16px` (browser default). All rem calculations assume `1rem = 16px`.
- **Conversion guide**:
  - `4px` → `0.25rem`
  - `8px` → `0.5rem`
  - `16px` → `1rem`
  - `24px` → `1.5rem`
  - `32px` → `2rem`

### Theme Values

- Prefer CSS variables for theme values to support runtime switching (e.g., dark mode).

## Shared Components

Import visual components from `fe-shared-ui` whenever possible. Only create web-specific overrides for behavior that cannot be expressed cross-platform.

## Performance

- Lazy-load heavy components with `next/dynamic`
- Optimize images with `next/image`
- Minimize client-side JavaScript by leveraging Server Components
