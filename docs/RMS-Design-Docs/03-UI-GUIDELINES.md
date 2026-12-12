# 03 — UI Guidelines

## 1. Composition
- Build layouts on a clear grid.
- Use alignment and spacing to create order.
- Prefer one dominant visual per section over many competing elements.
- Use asymmetry where it improves the story, while preserving grid alignment.
- Keep content widths readable; avoid long, edge-to-edge paragraphs.
- Do not add decoration merely to fill empty space.

## 2. Visual hierarchy
Every page should have:
- One clear primary heading or page title.
- A clear next action where relevant.
- Distinct primary, secondary and supporting information.
- Consistent text sizes and weights for repeated roles.

For dashboard pages, the hierarchy should prioritize page title, critical metrics, task/action area, then supporting analytics and tables.

## 3. Navigation
### Marketing navbar
- Wordmark on the left.
- Main navigation links in a compact central/right group.
- One clear primary CTA.
- Subtle bottom border where needed.
- Do not add unnecessary icons or extra navigation items.

### Application navigation
- Persistent sidebar on desktop.
- Clear active state.
- Group related operational modules.
- Keep labels explicit; do not rely on icons alone.
- On smaller screens, use a drawer or compact navigation pattern with an accessible trigger.

## 4. Cards and panels
- Use cards when they group related information or actions.
- Avoid wrapping every small piece of content in its own card.
- Keep padding consistent.
- Use subtle borders and restrained surface changes.
- Cards containing operational data should be compact and scannable.

## 5. Buttons and controls
- Primary action: accent background, high-contrast text.
- Secondary action: transparent/warm surface with border or text treatment.
- Destructive action: semantic danger styling and confirmation where appropriate.
- Use concise action labels that describe the result.
- Provide hover, focus, active, disabled and loading states.
- Never use a button for navigation when a link is semantically correct.

## 6. Data visualization
- Charts must use real queried data or clearly marked development fixtures.
- Label axes, units and date ranges.
- Provide useful empty states when no data exists.
- Do not rely on color alone to distinguish series or status.
- Tooltips must be readable and keyboard-accessible where the chart library permits.
- Avoid decorative chart shapes that imply real metrics.

## 7. Tables and lists
- Use clear column labels.
- Align numeric values consistently.
- Keep row height comfortable but efficient.
- Make status labels readable and semantically colored.
- Provide loading, empty and error states.
- Support responsive overflow or an alternate compact layout on small screens.
- Keep important row actions discoverable.

## 8. Forms
- Persistent labels; placeholders are examples, not labels.
- Show validation close to the relevant field.
- Explain required formats and constraints.
- Preserve entered values after validation errors.
- Provide submission/loading/success/error feedback.
- Use confirmation for irreversible or high-impact actions.

## 9. Feedback states
Every data-driven feature should account for:
- Loading/skeleton
- Empty
- Error
- Success
- Disabled/permission-restricted
- Offline/network failure (the product is cloud-first, so clearly explain connection failures rather than implying offline-first behavior)

## 10. Motion
- Motion should clarify state changes, hierarchy or navigation.
- Keep transitions subtle and short.
- Avoid parallax, large scroll theatrics or animation that delays operational tasks.
- Respect `prefers-reduced-motion`.
- Do not animate every card on page load.
