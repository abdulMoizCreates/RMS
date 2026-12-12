# AI Coding Agent Guidelines --- RestaurantOS

These instructions apply to any AI coding agent working in this
repository.

## 1. First action: inspect, do not overwrite

Before changing code: - Inspect the full repository structure. - Read
`package.json`, existing configuration, and current documentation. -
Identify the installed Next.js, React, Tailwind, Supabase, and
component-library versions. - Inspect existing routes, components,
migrations, and environment variable examples. - Run the existing checks
if possible. - Report what already exists and what is missing.

Do not assume the repository is empty. Do not replace working code or
configuration without explaining why.

## 2. Source of truth

Read these documents before implementing: 1. `PRD.md` 2. `MVP_SCOPE.md`
3. `ROUTES.md` 4. `BUSINESS_LOGIC.md` 5. `DATA_MODEL.md` 6.
`AUTH_RBAC_SECURITY.md` 7. `TECHNICAL_ARCHITECTURE.md`

If instructions conflict, stop and identify the conflict. Do not invent
a product decision.

## 3. Scope discipline

-   Implement only approved MVP functionality.
-   Do not add inventory, delivery, reservations, payroll, AI,
    multi-branch, subscription billing, or offline sync unless
    explicitly requested.
-   Do not create non-functional placeholder pages or fake data
    presented as real.
-   Do not add navigation for unimplemented features.
-   Record useful future ideas separately instead of expanding scope.

## 4. Work in small steps

For each task: 1. State the intended outcome and files likely to change.
2. Inspect relevant existing code. 3. Implement one coherent feature. 4.
Run type checking, linting, and relevant tests. 5. Fix regressions
caused by the change. 6. Summarize changed files, behavior, checks, and
remaining issues.

Do not attempt the entire application in one giant change.

## 5. Security rules

-   Never expose Supabase service-role keys in client code.
-   Never bypass or disable RLS to make a query work.
-   Every tenant-owned operation must verify restaurant membership and
    permission.
-   Never trust a restaurant ID, price, total, role, or permission
    supplied by the browser.
-   Enforce important rules on the server and database.
-   Validate all inputs.
-   Do not log secrets or authentication tokens.

## 6. Business logic rules

-   Server/database calculations are authoritative.
-   Preserve item name and price snapshots on order lines.
-   Keep payment status separate from kitchen/order status.
-   Enforce valid order status transitions.
-   Protect against duplicate order/payment submissions.
-   Preserve cancelled orders in history.
-   Use the restaurant timezone for business-day reporting.
-   Do not call sales "profit".
-   Do not invent tax, discount, service-charge, refund, or
    partial-payment behavior.

## 7. Code quality

-   Use TypeScript; avoid `any` unless justified and isolated.
-   Prefer small, readable components.
-   Keep business logic out of presentation components.
-   Reuse established project patterns.
-   Avoid unnecessary abstractions and dependencies.
-   Use semantic HTML and accessible controls.
-   Handle loading, empty, success, and error states.
-   Do not leave dead buttons or fake interactions.
-   Do not add comments that merely repeat obvious code.

## 8. UI and design references

UI references and the design system will be provided later. Until
then: - Do not invent a final visual identity. - Do not install
animation or design libraries speculatively. - Do not make broad visual
redesigns without an approved reference. - Build only the necessary
functional foundation when explicitly asked. - Once design references
are supplied, study them and document implementation decisions before
building the screens.

## 9. Dependencies and commands

-   Inspect installed versions before installing packages.
-   Do not blindly install the latest version if it conflicts with the
    existing project.
-   Explain why each new dependency is needed.
-   Prefer existing project capabilities over adding another library.
-   Never overwrite lockfiles or package configuration without checking
    the impact.

## 10. Completion report

At the end of each task, report: - What was implemented. - Files
created/changed. - Commands and checks run. - Any failing checks and
their cause. - Security or migration implications. - What should be done
next.

Never claim a feature is complete if it has only been scaffolded.
