# Authentication, Roles, Permissions, and Security

## 1. Authentication

Use Supabase Auth for: - Email/password registration and login. -
Password reset. - Session management. - Invitation acceptance flow,
integrated with a secure server-side process.

Use the official current Supabase SSR approach for Next.js. Keep session
handling on the server where appropriate and follow current package
documentation.

## 2. Tenant membership

A restaurant is a tenant/workspace. A user gains access through an
active `restaurant_members` record.

Rules: - Never infer access from a user-submitted restaurant ID. -
Resolve membership using the authenticated user on the server. - Every
tenant-owned query and mutation must be scoped to an authorized
restaurant. - A user with no active membership must not access
restaurant application routes. - A user may eventually have memberships
in multiple restaurants; active workspace selection must be validated.

## 3. Initial roles

Proposed built-in roles:

  Role      Intended responsibility
  --------- -----------------------------------------------------
  Owner     Full control over the restaurant workspace
  Manager   Daily operations and selected management functions
  Cashier   POS, payment recording, and order lookup
  Waiter    Create/manage permitted orders and table assignment
  Kitchen   View kitchen queue and update preparation status

## 4. Permission model

Prefer explicit permission keys over scattered role-name checks.

Suggested permission keys: - `dashboard.view` - `pos.use` -
`orders.view` - `orders.create` - `orders.update_status` -
`orders.cancel` - `payments.record` - `menu.view` - `menu.manage` -
`tables.view` - `tables.manage` - `staff.view` - `staff.manage` -
`reports.view` - `settings.manage` - `kitchen.view` -
`kitchen.update_status`

The final role-to-permission matrix must be approved before
implementation. Default-deny access. Do not assume every manager should
automatically have every permission.

## 5. Supabase Row Level Security

-   Enable RLS on every tenant-owned table.
-   Policies must verify authenticated user membership in the row's
    restaurant.
-   Apply policies to SELECT, INSERT, UPDATE, and DELETE as appropriate.
-   Use restrictive policies for sensitive operations.
-   Verify that referenced related rows belong to the same restaurant.
-   Test both allowed and denied cross-tenant access.
-   Do not expose the Supabase service-role key to the browser.
-   Never disable RLS to make a feature work.

## 6. Server-side authorization

RLS is a required database boundary, not a replacement for application
authorization.

For each mutation: 1. Authenticate the user. 2. Resolve active
restaurant membership. 3. Check the required permission. 4. Validate all
inputs. 5. Execute the operation safely. 6. Return only necessary data.

Do not rely on hiding buttons or sidebar links to enforce permissions.

## 7. Invitation security

-   Generate cryptographically secure, high-entropy invitation tokens.
-   Store only a hash of the token.
-   Set an expiry.
-   Make acceptance single-use and atomic.
-   Validate invited email and intended restaurant.
-   Never allow an invitation to grant a role above the inviter's
    authority.
-   Avoid leaking whether arbitrary email addresses have accounts.

## 8. Sensitive operations

-   Protect the last active owner from accidental removal.
-   Require authorization for order cancellation and payment changes.
-   Keep an audit history for important operational actions.
-   Do not log passwords, access tokens, invitation tokens, or service
    keys.
-   Validate uploaded file type and size if image upload is implemented.

## 9. Security test cases

At minimum, test: - Anonymous user cannot access protected routes. -
Restaurant A member cannot read Restaurant B data. - Restaurant A member
cannot mutate Restaurant B data. - Kitchen role cannot view reports or
change menu prices without permission. - Cashier cannot manage staff
unless explicitly permitted. - Expired or reused invitation cannot be
accepted. - A user cannot self-assign owner privileges. -
Client-supplied totals and restaurant IDs cannot bypass server/database
rules.
