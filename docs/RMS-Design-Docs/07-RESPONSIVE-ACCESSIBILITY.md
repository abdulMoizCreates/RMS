# 07 — Responsive and Accessibility Requirements

## 1. Responsive behavior
### Desktop
- Marketing sections use their intended editorial grid.
- Dashboard uses sidebar + topbar + main content.
- Tables and charts have enough room for labels and values.

### Tablet
- Reduce outer gutters and grid columns.
- Allow feature and pricing layouts to wrap intentionally.
- Sidebar may become compact or collapsible.
- Keep important dashboard metrics visible without excessive scrolling.

### Mobile
- Stack split editorial sections in a deliberate reading order.
- Keep headings readable and avoid oversized line breaks.
- Stack or horizontally scroll pricing cards only when usability remains clear.
- Replace desktop sidebar with a drawer or compact navigation.
- KPI cards should use a clear one- or two-column layout.
- Tables should use responsive overflow or a purpose-built compact list.
- Charts must remain legible; do not merely shrink them.
- Keep primary actions easy to reach.

Do not use one fixed desktop screenshot as the layout for every breakpoint.

## 2. Accessibility
- Use semantic landmarks and heading order.
- Provide visible keyboard focus.
- Ensure all controls are keyboard operable.
- Associate labels with form fields.
- Provide accessible names for icon-only buttons.
- Do not communicate status using color alone.
- Maintain sufficient text/background contrast.
- Respect reduced-motion preferences.
- Use appropriate table headers and accessible chart summaries.
- Provide useful error messages and announce important async updates.
- Ensure dialogs trap focus appropriately and restore focus when closed.

## 3. Interaction states
Design and implement:
- Default
- Hover
- Focus-visible
- Active/pressed
- Disabled
- Loading
- Success
- Error
- Empty

Do not treat hover as the only way to reveal important information.
