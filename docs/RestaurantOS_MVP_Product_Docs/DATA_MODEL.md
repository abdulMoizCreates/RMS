# Proposed Data Model

**Database:** Supabase PostgreSQL\
**Status:** Conceptual schema proposal --- review before writing
migrations.

## 1. Modeling principles

-   Every tenant-owned business record must include `restaurant_id`.
-   `restaurant_id` must be validated against the authenticated user's
    active membership.
-   Use foreign keys and unique constraints to preserve tenant
    boundaries.
-   Use UUID primary keys unless there is a strong reason otherwise.
-   Use `created_at` and `updated_at` timestamps consistently.
-   Prefer archive/soft-delete behavior for historical business records.
-   Store order line snapshots so history remains accurate after menu
    edits.
-   Never rely on frontend filtering as tenant isolation.

## 2. Core tables

### `profiles`

User profile information linked to `auth.users`. - `id` UUID PK,
references `auth.users.id` - `full_name` - `phone` nullable -
`avatar_url` nullable - `created_at`, `updated_at`

Do not duplicate authentication credentials in this table.

### `restaurants`

Tenant/workspace record. - `id` UUID PK - `name` - `slug` unique (if
used in URLs) - `phone` nullable - `email` nullable - `address`
nullable - `currency_code` default `PKR` - `timezone` default
`Asia/Karachi` - `created_at`, `updated_at`

### `restaurant_members`

Membership joining a user to a restaurant. - `id` UUID PK -
`restaurant_id` FK - `user_id` FK to `auth.users.id` - `role` or role
reference - `is_active` - `joined_at` - Unique constraint on
`(restaurant_id, user_id)`

A user may eventually belong to more than one restaurant. Do not assume
one global role per user.

### `restaurant_invitations`

-   `id` UUID PK
-   `restaurant_id` FK
-   `email`
-   `role`
-   `token_hash` (never store a raw reusable invitation token)
-   `expires_at`
-   `accepted_at` nullable
-   `invited_by`
-   `created_at`

### `menu_categories`

-   `id` UUID PK
-   `restaurant_id` FK
-   `name`
-   `sort_order`
-   `is_active`
-   `created_at`, `updated_at`

### `menu_items`

-   `id` UUID PK
-   `restaurant_id` FK
-   `category_id` FK
-   `name`
-   `description` nullable
-   `price`
-   `image_path` nullable
-   `is_available`
-   `is_archived`
-   `created_at`, `updated_at`

Ensure category and item belong to the same restaurant, using suitable
composite constraints or secure server-side validation.

### `restaurant_tables`

-   `id` UUID PK
-   `restaurant_id` FK
-   `name` or `table_number`
-   `capacity` nullable
-   `status`
-   `is_active`
-   `created_at`, `updated_at`

### `orders`

-   `id` UUID PK
-   `restaurant_id` FK
-   `order_number` (unique within restaurant)
-   `order_type`
-   `table_id` nullable FK
-   `status`
-   `payment_status`
-   `subtotal`
-   `discount_total` only if discounts are approved
-   `tax_total` only if tax is approved
-   `total`
-   `notes` nullable
-   `created_by`
-   `created_at`, `updated_at`
-   `completed_at` nullable

Use a unique constraint on `(restaurant_id, order_number)`.

### `order_items`

-   `id` UUID PK
-   `restaurant_id` FK
-   `order_id` FK
-   `menu_item_id` nullable FK for historical resilience
-   `item_name_snapshot`
-   `unit_price_snapshot`
-   `quantity`
-   `line_total`
-   `notes` nullable
-   `created_at`

### `payments`

-   `id` UUID PK
-   `restaurant_id` FK
-   `order_id` FK
-   `method`
-   `amount`
-   `status`
-   `recorded_by`
-   `created_at`

For MVP, support cash and full payment unless partial payments are
explicitly approved.

### `order_status_history`

-   `id` UUID PK
-   `restaurant_id` FK
-   `order_id` FK
-   `from_status` nullable
-   `to_status`
-   `changed_by`
-   `created_at`
-   `note` nullable

## 3. Relationships

``` text
auth.users
   | 1
   |----< profiles
   |
   |----< restaurant_members >---- restaurants
                                  |
                                  |----< restaurant_invitations
                                  |----< menu_categories
                                  |----< menu_items
                                  |----< restaurant_tables
                                  |----< orders
                                            |----< order_items
                                            |----< payments
                                            |----< order_status_history
```

## 4. Indexes to consider

-   `restaurant_members(user_id, is_active)`
-   `menu_categories(restaurant_id, is_active, sort_order)`
-   `menu_items(restaurant_id, category_id, is_available)`
-   `orders(restaurant_id, created_at)`
-   `orders(restaurant_id, status, created_at)`
-   `orders(restaurant_id, order_number)`
-   `order_items(order_id)`
-   `payments(restaurant_id, created_at)`
-   `order_status_history(order_id, created_at)`

Confirm indexes against actual query patterns and query plans.

## 5. Database integrity requirements

-   Use check constraints for valid status values and positive
    quantities/prices where appropriate.
-   Use foreign keys that prevent cross-tenant relationships.
-   Use transactions or database functions for order creation, line
    insertion, payment recording, table occupation, and status history
    where atomicity is required.
-   Do not permit a client to choose arbitrary `restaurant_id` values
    without membership validation.
-   Use RLS on tenant-owned tables.
-   Avoid broad policies such as `USING (true)` on private business
    data.

## 6. Decisions still required before migrations

-   Exact money representation: integer minor units or numeric decimal.
-   Whether taxes, service charges, and discounts are in MVP.
-   Whether partial payments are in MVP.
-   Whether order numbers reset daily or are sequential per restaurant.
-   Whether table status is stored or derived from active orders.
-   Exact invitation delivery method.
-   Whether menu item images are required for MVP.
