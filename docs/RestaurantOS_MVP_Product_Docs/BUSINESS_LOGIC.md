# Business Logic and Workflow Rules

This document defines the initial operational behavior. If UI copy or a
coding-agent assumption conflicts with these rules, raise the conflict
rather than silently changing the workflow.

## 1. Order types

MVP supports: - `dine_in` - `takeaway`

Delivery is deferred.

A dine-in order must reference an active table belonging to the same
restaurant. A takeaway order must not reserve a table.

## 2. Order lifecycle

Proposed order statuses:

``` text
draft -> placed -> preparing -> ready -> completed
                  \-> cancelled
```

Rules: - Draft orders are editable and are not sent to the kitchen. -
Placed orders are confirmed and visible to the kitchen. - Preparing
means kitchen work has started. - Ready means the kitchen has completed
preparation. - Completed means the restaurant has closed the order
workflow. - Cancelled orders remain in history and must not be
physically deleted. - Invalid status jumps must be rejected
server-side. - Any exceptional transition, such as cancellation after
preparation begins, must be permission-controlled and recorded.

The kitchen view should primarily show `placed`, `preparing`, and
`ready` orders.

## 3. Payment lifecycle

Keep payment state separate from kitchen/order state.

Initial payment methods: - `cash`

Initial payment statuses: - `unpaid` - `paid` - `partially_paid`
(include only if split/partial payment is approved before
implementation; otherwise defer) - `refunded` (defer refund workflow
unless explicitly required)

MVP baseline is full cash payment. Do not mark an order paid merely
because the order was placed. Payment recording must be an explicit
action.

If payment and order creation occur in one user action, handle them
transactionally on the server or through a secure database function.

## 4. Pricing and totals

-   Store monetary values using integer minor units (for PKR, integer
    rupees may be sufficient for the initial product; choose one
    representation consistently before schema implementation).
-   The server recalculates all line totals and order totals from
    trusted menu prices and quantities.
-   Never trust a total submitted by the browser.
-   Snapshot item name and unit price onto each order line when the
    order is placed.
-   Later menu price changes must not alter historical orders.
-   Validate quantity as a positive bounded number.
-   Discount, tax, and service-charge behavior is an open decision; do
    not invent defaults.

## 5. Table lifecycle

Proposed table statuses: - `available` - `occupied` - `inactive`

Rules: - A table can be occupied by at most one active dine-in order. -
Assigning an active dine-in order marks the table occupied. - Completing
or cancelling the active order releases the table, subject to the final
cancellation policy. - Inactive tables cannot be assigned to new
orders. - Table and order must belong to the same restaurant.

## 6. Menu lifecycle

-   Categories and menu items belong to one restaurant.
-   Items may be marked unavailable without deleting them.
-   Archived items are hidden from new POS selection.
-   Historical order lines preserve item name and price snapshots.
-   Category deletion must be blocked or safely handled if active items
    still reference it.

## 7. Kitchen behavior

-   Kitchen staff can read active kitchen orders and update only allowed
    preparation statuses.
-   Kitchen staff must not edit prices or record payments unless
    separately granted permission.
-   Order notes must be visible to kitchen staff.
-   Status changes should include actor and timestamp.

## 8. Dashboard and reporting

-   Use the restaurant timezone to define the business day.
-   Reports must use server/database queries, not totals calculated only
    from currently loaded browser rows.
-   Clearly define whether a sales metric is based on placed orders,
    completed orders, or paid orders.
-   MVP default: show paid cash collections separately from order value;
    do not call order value "profit".
-   Cancelled orders should be excluded from sales totals unless a
    report explicitly labels them.
-   Date-range boundaries should be timezone-aware.

## 9. Duplicate submission and concurrency

-   POS submission should include an idempotency key or equivalent
    protection.
-   Repeated clicks/retries must not create duplicate orders or
    payments.
-   Table assignment must be protected against concurrent assignment.
-   Database constraints and transactions should enforce critical
    invariants; UI checks alone are insufficient.

## 10. Auditability

Record important actions with: - restaurant/workspace ID - actor user
ID - entity type and entity ID - action - timestamp - safe metadata
where useful

Do not store passwords, tokens, or sensitive secrets in audit metadata.
