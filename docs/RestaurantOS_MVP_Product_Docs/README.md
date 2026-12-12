# RestaurantOS --- Product & Engineering Documents

This package defines the initial MVP scope and implementation direction
for RestaurantOS.

## Documents

-   `PRD.md` --- product goals, users, requirements, acceptance
    criteria.
-   `MVP_SCOPE.md` --- included, excluded, and deferred capabilities.
-   `ROUTES.md` --- canonical route inventory and access expectations.
-   `BUSINESS_LOGIC.md` --- core workflows, statuses, and business
    rules.
-   `DATA_MODEL.md` --- proposed relational data model and
    relationships.
-   `AUTH_RBAC_SECURITY.md` --- authentication, roles, permissions, and
    tenant isolation.
-   `TECHNICAL_ARCHITECTURE.md` --- stack, application boundaries, and
    implementation principles.
-   `AI_AGENT_GUIDELINES.md` --- rules for coding agents working in this
    repository.

## Current decisions

-   Cloud-first web application; no local-first/offline mode in the MVP.
-   Next.js, Tailwind CSS, Lucide icons, and Supabase.
-   PostgreSQL is the primary database.
-   PKR and `Asia/Karachi` are the initial defaults.
-   The product targets small-to-medium Pakistani restaurants.
-   Multi-tenant foundations are required from the beginning.
-   UI reference images and `DESIGN.md` are intentionally not included
    yet.

## Status and assumptions

These documents are a proposed baseline, not a claim that every detail
has been validated with restaurant operators. Any item marked
**Proposed** should be reviewed before implementation. Do not silently
expand MVP scope.
