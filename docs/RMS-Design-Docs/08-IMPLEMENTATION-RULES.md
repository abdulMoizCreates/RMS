# 08 — Instructions for the OpenCode Coding Agent

You are implementing the RMS UI using the existing project structure and approved design references.

## Mandatory workflow
1. Inspect the existing repository before editing.
2. Read the project documentation and existing architecture.
3. Identify installed dependencies and reuse them where appropriate.
4. Do not replace working architecture or configuration without a clear reason.
5. Create or update project documentation when implementation decisions are made.
6. Implement one page/section at a time.
7. Compare the result against the corresponding reference at the same viewport size.
8. Run lint, type checks and build after meaningful changes.
9. Fix regressions before moving to the next section.

## Visual implementation rules
- Follow `01-DESIGN-FOUNDATION.md` through `07-RESPONSIVE-ACCESSIBILITY.md`.
- Use the approved light warm canvas `#FBFAF7`.
- Preserve the palette: `#F4F1EA`, `#292724`, `#895744`.
- Use Inter as the primary font with tight tracking.
- Use editorial italic serif sparingly in marketing headings only.
- Follow Swiss grid discipline, clear hierarchy and purposeful whitespace.
- Keep components minimal and functional.
- Use Lucide icons.
- Avoid generic SaaS decoration, excessive rounded cards, glassmorphism and unnecessary gradients.

## Reference-image rules
- Each section reference is a separate target.
- Do not regenerate the already-approved hero while implementing later landing sections.
- Do not combine all section references into one long screenshot.
- Do not insert a reference screenshot as a page background.
- Recreate layout, typography, controls, cards, charts and tables as real components.
- Use real photography assets separately from UI elements.
- Where a screenshot contains fake metrics, testimonials, prices or names, do not copy them into production.

## Data and functionality
- The current architecture is cloud-first with Supabase; do not add local-first/hybrid behavior to the current scope.
- Use real Supabase data for authenticated application screens.
- Respect authentication and role/permission checks.
- Never expose service-role credentials in client code.
- Handle loading, empty, error and permission-restricted states.
- Do not create fake actions or nonfunctional controls.
- Do not invent business rules, order status transitions, pricing, plan limits or permissions.

## Quality gate
Before marking a section complete:
- Match its reference composition and hierarchy.
- Check desktop, tablet and mobile.
- Verify keyboard navigation and focus states.
- Verify all visible controls work.
- Verify data is real or clearly marked as development fixture data.
- Run the available lint/typecheck/build commands.
- Summarize files changed and any unresolved product decisions.

## Scope discipline
Detailed designs for Orders, Menu, Inventory, Staff, Analytics and Settings have not yet been approved. Do not invent their full workflows. Ask for or wait for the relevant product requirements and dedicated UI references.
