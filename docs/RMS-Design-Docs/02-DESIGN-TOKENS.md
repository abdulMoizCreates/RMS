# 02 — Design Tokens

Use these tokens consistently. Prefer CSS variables or Tailwind theme extensions over scattered literal values.

## 1. Color tokens
```css
:root {
  --color-canvas: #FBFAF7;
  --color-surface-warm: #F4F1EA;
  --color-ink: #292724;
  --color-accent: #895744;
  --color-border: #E8E3DC;

  /* Semantic colors: use accessible, restrained tones */
  --color-success: #2F7653;
  --color-warning: #A66A25;
  --color-danger: #B4483F;
  --color-info: #426B83;

  --color-text-secondary: #716D67;
  --color-surface-white: #FFFFFF;
}
```

Do not use semantic colors as decorative accents. Verify text/background contrast before shipping.

## 2. Typography tokens
Suggested starting scale:
```css
:root {
  --font-sans: "Inter", sans-serif;
  --font-editorial: "Your selected serif family", Georgia, serif;

  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;
  --text-display: clamp(2.75rem, 5vw, 4.75rem);
}
```

Use the selected serif only after the exact font is chosen and licensed/available in the project. Do not silently substitute multiple serif families.

## 3. Spacing
Use a consistent 4px base rhythm. Suggested values:
- 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px.

Use larger section spacing on marketing pages and tighter spacing in dense operational screens.

## 4. Radius
Use restrained radii:
- Small controls: 6–8px
- Standard cards/panels: 10–14px
- Large image frames: 12–18px
- Pills: only for compact tags, status labels or deliberate segmented controls

Avoid rounding every container.

## 5. Borders and shadows
- Prefer a 1px `--color-border` border.
- Use shadows only to establish elevation or separation.
- Avoid large blurred shadows, glow effects and multiple nested shadows.
- Dashboard cards should rely primarily on spacing, surface contrast and subtle borders.

## 6. Layout
- Marketing site: centered max-width container, disciplined column grid and generous vertical rhythm.
- Dashboard: fixed/compact sidebar on desktop, flexible content area, consistent gutters and aligned panels.
- Use a consistent spacing scale and responsive container widths.
- Avoid arbitrary offsets that only work at one screenshot size.

## 7. Dark sidebar
The admin dashboard reference uses a dark espresso/charcoal sidebar. Start with `--color-ink` (`#292724`) as the base. Use a slightly lighter warm brown surface for the active navigation item, with high-contrast text and icons. Do not introduce a new unrelated dark palette.
