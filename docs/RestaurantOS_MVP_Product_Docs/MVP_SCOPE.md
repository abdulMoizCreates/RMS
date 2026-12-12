# MVP Scope and Release Boundaries

## Release objective

Deliver a usable first version for one restaurant workspace at a time,
while the underlying data model supports multiple independent restaurant
workspaces.

## Included in MVP

  -----------------------------------------------------------------------
  Area                                Included capabilities
  ----------------------------------- -----------------------------------
  Account access                      Register, login, password recovery,
                                      invitation acceptance

  Onboarding                          Create workspace and basic
                                      restaurant profile

  Dashboard                           Today's sales, order counts, status
                                      summary

  Menu                                Categories and menu items CRUD,
                                      availability

  POS                                 Cart, quantities, dine-in/takeaway,
                                      notes, order confirmation

  Payments                            Cash payment recording

  Orders                              List, detail, filters, status
                                      updates

  Kitchen                             Active tickets and preparation
                                      status

  Tables                              Basic table list and availability

  Staff                               Invite, membership status, basic
                                      roles

  Reports                             Daily/monthly and date-range sales
                                      summaries

  Settings                            Basic restaurant settings and user
                                      profile
  -----------------------------------------------------------------------

## Explicitly excluded

-   Offline/local-first operation and synchronization.
-   Inventory and ingredient-level stock deduction.
-   Supplier and purchase workflows.
-   Delivery dispatch and rider tracking.
-   Reservations and waitlists.
-   Multi-branch operations.
-   Payroll and attendance.
-   Accounting ledger and expense management.
-   Customer CRM and loyalty.
-   Online customer ordering.
-   Payment gateway integrations.
-   AI features.
-   Subscription billing and automated plan enforcement.

## MVP guardrails

-   Do not create placeholder pages for excluded modules.
-   Do not add navigation items for features that do not work.
-   Do not build abstractions for speculative future features unless
    they are needed for tenant isolation, security, or current
    workflows.
-   Keep database fields and APIs focused on current requirements.
-   Record future ideas in a backlog rather than silently adding them to
    MVP.

## Suggested implementation order

1.  Repository audit and foundation.
2.  Supabase project configuration and schema.
3.  Authentication and tenant membership.
4.  Onboarding and restaurant settings.
5.  Menu and table management.
6.  Order creation and POS.
7.  Kitchen display and order status flow.
8.  Payments and receipt printing.
9.  Dashboard and reports.
10. Staff management, hardening, and pilot testing.

## Definition of done

A feature is done only when its UI, authorization, server-side
validation, database behavior, loading/empty/error states, and relevant
tests are implemented. A visually complete screen with non-functional
controls is not done.
