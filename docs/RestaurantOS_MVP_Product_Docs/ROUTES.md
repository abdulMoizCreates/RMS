# Route Inventory --- MVP

**Framework:** Next.js App Router\
**Status:** Proposed route baseline\
**Count:** 21 URL endpoints, including one authentication callback
handler.

Route groups such as `(auth)` do not appear in the URL. Dynamic segments
are shown in square brackets.

## 1. Public and authentication

  --------------------------------------------------------------------------
  URL                  Type              Purpose           Access
  -------------------- ----------------- ----------------- -----------------
  `/`                  Page              Product landing   Public
                                         page              

  `/login`             Page              Sign in           Public

  `/register`          Page              Create owner      Public
                                         account           

  `/forgot-password`   Page              Request password  Public
                                         reset             

  `/reset-password`    Page              Set a new         Valid reset
                                         password          session

  `/auth/callback`     Route handler     Complete          Supabase callback
                                         supported auth    validation
                                         callback flow     

  `/invite/[token]`    Page              Accept staff      Valid, unexpired
                                         invitation        token
  --------------------------------------------------------------------------

## 2. Onboarding

  --------------------------------------------------------------------------------
  URL                        Type              Purpose           Access
  -------------------------- ----------------- ----------------- -----------------
  `/onboarding`              Page              Welcome and setup Authenticated
                                               entry             user without
                                                                 completed setup

  `/onboarding/restaurant`   Page              Enter restaurant  Authenticated
                                               details           user with setup
                                                                 access

  `/onboarding/complete`     Page              Setup             Authenticated
                                               confirmation      workspace owner
  --------------------------------------------------------------------------------

Onboarding pages may become a multi-step flow later. Keep the URL
structure simple unless a real user need justifies more routes.

## 3. Restaurant application

All `/app/*` routes require authentication and active membership in the
selected restaurant workspace.

  -------------------------------------------------------------------------
  URL                       Purpose                 Typical access
  ------------------------- ----------------------- -----------------------
  `/app/dashboard`          Operational overview    Owner, manager

  `/app/pos`                Create and bill orders  Owner, manager,
                                                    cashier, permitted
                                                    waiter

  `/app/orders`             Order list and filters  Owner, manager,
                                                    cashier, waiter

  `/app/orders/[orderId]`   Order details           Authorized operational
                                                    roles

  `/app/menu`               Manage categories and   Owner, manager,
                            items                   permitted staff

  `/app/tables`             Manage tables and       Owner, manager, waiter
                            availability            

  `/app/staff`              Manage restaurant       Owner, manager with
                            members                 permission

  `/app/reports`            Sales reports           Owner, manager with
                                                    permission

  `/app/settings`           Restaurant              Owner, manager with
                            configuration           permission

  `/app/profile`            Personal profile        Authenticated workspace
                                                    member
  -------------------------------------------------------------------------

## 4. Kitchen

  -----------------------------------------------------------------------
  URL                     Purpose                 Typical access
  ----------------------- ----------------------- -----------------------
  `/kitchen`              Kitchen order queue and Kitchen staff and
                          status updates          authorized managers

  -----------------------------------------------------------------------

Kitchen should have a focused layout separate from the main management
shell.

## 5. Suggested App Router structure

``` text
src/app/
├── page.tsx
├── (auth)/
│   ├── login/page.tsx
│   ├── register/page.tsx
│   ├── forgot-password/page.tsx
│   ├── reset-password/page.tsx
│   └── auth/callback/route.ts
├── invite/
│   └── [token]/page.tsx
├── onboarding/
│   ├── page.tsx
│   ├── restaurant/page.tsx
│   └── complete/page.tsx
├── app/
│   ├── layout.tsx
│   ├── dashboard/page.tsx
│   ├── pos/page.tsx
│   ├── orders/
│   │   ├── page.tsx
│   │   └── [orderId]/page.tsx
│   ├── menu/page.tsx
│   ├── tables/page.tsx
│   ├── staff/page.tsx
│   ├── reports/page.tsx
│   ├── settings/page.tsx
│   └── profile/page.tsx
└── kitchen/
    ├── layout.tsx
    └── page.tsx
```

## 6. Route behavior rules

-   Protect routes on the server; hiding navigation links is not
    authorization.
-   Resolve the active restaurant membership server-side.
-   Never accept a client-provided restaurant ID as proof of access.
-   Verify access to the specific order before rendering
    `/app/orders/[orderId]`.
-   Invalid, expired, or already-used invitation tokens must show a
    clear recovery state.
-   Redirect users according to setup state and membership, not merely
    whether they are logged in.
-   Use not-found responses for records outside the user's tenant where
    appropriate, avoiding information leakage.

## 7. Routes versus UI states

The following should initially be dialogs, drawers, tabs, or inline
states rather than additional routes: - Create/edit category. -
Create/edit menu item. - Add/edit table. - Invite staff. - Change member
role. - Add items to an order. - Confirm payment. - Print receipt. -
Order status confirmation.

Promote an interaction to a dedicated route only if it needs a shareable
URL, deep linking, substantial complexity, or a distinct navigation
context.

## 8. Route count clarification

The 21 count includes `/auth/callback`, which is a route handler and not
a visible page. The application therefore has 20 page endpoints plus one
callback handler. This count is a planning inventory, not a requirement
to create every page in one development phase.
