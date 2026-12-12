# Technical Architecture --- MVP

## 1. Stack

  Layer            Choice
  ---------------- ----------------------------------------------------
  Web framework    Next.js App Router
  Language         TypeScript
  Styling          Tailwind CSS
  Icons            Lucide
  Database         Supabase PostgreSQL
  Authentication   Supabase Auth
  Realtime         Supabase Realtime if justified for kitchen updates
  Hosting          To be selected before deployment

No separate Express server is required for the current MVP. Use Next.js
server-side capabilities and Supabase services.

## 2. Architecture overview

``` text
Browser
  |
  | HTTPS
  v
Next.js application
  |-- Server Components (read-oriented UI)
  |-- Client Components (interactive workflows)
  |-- Server Actions / Route Handlers (validated mutations)
  |-- Shared domain/service layer
  |
  v
Supabase
  |-- Auth
  |-- PostgreSQL + RLS
  |-- Storage (only if item images are implemented)
  |-- Realtime (only for justified live updates)
```

## 3. Application boundaries

-   UI components should not contain business-critical pricing or
    authorization logic.
-   Keep validation and domain rules in reusable server-side modules.
-   Keep Supabase client setup separated for browser and server
    contexts.
-   Use server-side data access for protected business records.
-   Mutations must re-check authentication, membership, and permission.
-   Use database transactions/functions for multi-record operations that
    must be atomic.

## 4. Suggested code organization

This is a starting point, not a mandate to create empty folders:

``` text
src/
├── app/
│   ├── (auth)/
│   ├── onboarding/
│   ├── app/
│   └── kitchen/
├── components/
│   ├── ui/
│   ├── shared/
│   └── modules/
│       ├── pos/
│       ├── orders/
│       ├── menu/
│       ├── tables/
│       ├── staff/
│       ├── reports/
│       └── kitchen/
├── lib/
│   ├── supabase/
│   ├── auth/
│   ├── permissions/
│   ├── validation/
│   └── utils/
├── services/
│   ├── orders/
│   ├── menu/
│   ├── reports/
│   └── restaurants/
└── types/
```

Adapt to the existing repository after auditing it. Do not overwrite a
working structure just to match this diagram.

## 5. Data access

-   Use generated Supabase database types once schema stabilizes.
-   Validate external input with a schema validation library selected
    during implementation.
-   Select only required columns.
-   Paginate long order histories.
-   Avoid N+1 query patterns.
-   Use database-side aggregation for reports.
-   Use indexes based on actual filters and joins.
-   Never expose private service credentials in client bundles.

## 6. Realtime

Kitchen updates may use Supabase Realtime. Before enabling it: - Confirm
RLS behavior for subscribed records. - Subscribe only to the active
restaurant's relevant orders. - Handle reconnects and duplicate events
safely. - Refetch authoritative state after reconnect. - Provide a
graceful loading/retry state.

Realtime is a delivery mechanism, not the source of truth. PostgreSQL
remains authoritative.

## 7. Error handling and observability

-   Use consistent error shapes.
-   Show staff understandable messages.
-   Keep technical details in server logs, not in user-facing errors.
-   Distinguish validation, authorization, network, and unexpected
    failures.
-   Do not silently swallow failed mutations.

## 8. Testing

-   Unit tests for pricing and status transition rules.
-   Integration tests for order creation and payment recording.
-   RLS tests for tenant isolation.
-   End-to-end tests for owner onboarding, POS order flow, and kitchen
    flow.
-   Test empty states and error states, not only populated screens.

## 9. Cost discipline

-   Start with the smallest suitable Supabase/hosting setup.
-   Monitor database size, egress, storage, and function usage.
-   Avoid storing redundant analytics snapshots until query performance
    requires them.
-   Avoid unnecessary Realtime subscriptions.
-   Do not promise unlimited usage before understanding infrastructure
    costs.
-   Confirm current provider pricing independently before selecting a
    paid production plan.

## 10. Future architecture note

Local-first/offline mode and local/cloud synchronization are explicitly
deferred. Do not implement sync queues, SQLite replication, or offline
write support in the MVP. Keep domain logic reasonably separated so a
future architecture change remains possible.
