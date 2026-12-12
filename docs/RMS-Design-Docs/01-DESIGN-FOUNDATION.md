# 01 — Design Foundation

## 1. Brand character
RMS should feel like a modern hospitality product: calm, capable, warm, precise and trustworthy.

The interface combines:
- **Editorial Hospitality:** warmth, considered food imagery, refined typography and generous breathing room.
- **Swiss Minimalism:** disciplined grids, clear hierarchy, precise alignment, functional decoration and restrained visual language.
- **Modern SaaS usability:** predictable navigation, readable data, clear states and efficient workflows.

The product must not look like a generic AI-generated SaaS template, a restaurant booking marketplace, or an overly luxurious fine-dining brochure.

## 2. Approved palette
| Token | Hex | Intended use |
|---|---|---|
| `canvas` | `#FBFAF7` | Main page background; lighter than the original palette |
| `surface-warm` | `#F4F1EA` | Secondary surfaces, selected panels and warm card backgrounds |
| `ink` | `#292724` | Main text and dark UI surfaces |
| `accent` | `#895744` | Primary actions, active indicators and restrained emphasis |
| `border` | `#E8E3DC` | Subtle separators and outlines |

The selected original palette remains meaningful: `#F4F1EA`, `#292724`, `#895744`. The landing page canvas was subsequently lightened to `#FBFAF7`.

### Usage rules
- Use `#FBFAF7` as the default marketing-page canvas.
- Use `#F4F1EA` to distinguish secondary areas without creating heavy card grids.
- Use `#292724` for readable text and dark surfaces.
- Use `#895744` sparingly; it is an accent, not a background for every section.
- Use `#E8E3DC` for low-contrast borders.
- Status colors (success, warning, danger) must remain semantically recognizable and must not be replaced with the brand accent.
- Do not invent a large secondary color palette. Add semantic tokens only when a component needs them.

## 3. Typography
### Primary family
Inter is the primary interface typeface.

### Editorial contrast
Use a refined italic serif selectively for editorial emphasis in marketing headings. It is a supporting voice, not a second dominant type system.

### Tracking guidance
- Large display headings: approximately `-0.055em`
- Body copy: approximately `-0.01em`
- Navigation: approximately `-0.02em`
- Buttons: approximately `-0.02em`

These are starting values. Check actual rendering at each size and avoid making text cramped or illegible.

### Hierarchy
Create hierarchy through:
1. Font size
2. Font weight
3. Line height
4. Contrast
5. Spacing and placement

Do not rely on accent color or italics alone to communicate hierarchy.

### Application UI
Use Inter throughout the authenticated dashboard and operational screens. Keep serif styling mostly within marketing/editorial moments; operational data must prioritize speed and legibility.

## 4. Design principles
1. **Purposeful minimalism:** every visible element must support comprehension, navigation or action.
2. **Strong hierarchy:** the most important information should be obvious at a glance.
3. **Whitespace with discipline:** use space to group and separate content, not to leave layouts feeling unfinished.
4. **Asymmetry with alignment:** compositions may be asymmetric, but must follow a clear grid.
5. **Hospitality without cliché:** use food and restaurant imagery thoughtfully; avoid decorative cloches, cutlery illustrations and random food motifs.
6. **Data clarity:** dashboard metrics and tables must be easier to scan than to admire.
7. **Consistency:** repeated components must share dimensions, states and interaction behavior.
8. **Responsive by design:** do not simply shrink the desktop layout.

## 5. Avoid
- Generic AI SaaS layouts and template-like gradients.
- Excessive glassmorphism, blur and floating cards.
- Decorative circles, arcs and outlines without a clear purpose.
- Excessive rounded cards and pill-shaped controls.
- Wide letter spacing, especially in Inter headings.
- Too many competing photographs.
- Unnecessary icons and dividers.
- Heavy shadows and colorful glows.
- Fake statistics, fabricated reviews, invented prices or unsupported claims.
