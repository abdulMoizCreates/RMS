# Product Requirements Document (PRD)

## RestaurantOS --- MVP

**Status:** Draft v1\
**Product type:** Multi-tenant restaurant management SaaS\
**Initial market:** Small-to-medium restaurants in Pakistan

## 1. Product summary

RestaurantOS is a straightforward web-based system that helps a local
restaurant manage everyday front-of-house and kitchen operations from
one place. The MVP focuses on menu management, order entry, billing,
basic table handling, staff access, kitchen order visibility, and
essential sales reporting.

The product should make restaurant work simpler, not introduce
additional technical burden. Staff should be able to complete common
tasks with minimal training.

## 2. Problem statement

Many small restaurants manage orders and daily sales through a mixture
of paper, verbal communication, messaging apps, and disconnected tools.
This can make order tracking, billing, kitchen coordination, and daily
sales visibility difficult.

RestaurantOS aims to bring these essential workflows into one
understandable system without the cost and complexity of enterprise
restaurant software.

## 3. Product vision

**Software restaurant ka kaam sambhale, restaurant software ka nahi.**

The product should be: - Easy to learn for non-technical staff. - Fast
for repetitive order and billing tasks. - Reliable and clear about the
state of an order. - Affordable to operate and maintain. - Structured to
support multiple independent restaurant businesses. - Extensible without
building future features prematurely.

## 4. Goals

1.  Allow an owner to create and configure a restaurant workspace.
2.  Allow authorized staff to sign in and perform role-appropriate
    tasks.
3.  Allow staff to maintain menu categories and menu items.
4.  Allow a cashier or authorized staff member to create and bill
    orders.
5.  Allow kitchen staff to see incoming orders and update preparation
    status.
6.  Support basic dine-in table assignment and takeaway orders.
7.  Give owners/managers a useful overview of sales and order activity.
8.  Keep each restaurant's data isolated from every other restaurant.

## 5. Non-goals for MVP

The following are deliberately outside the initial release: - Local
database, offline mode, or local/cloud synchronization. - Inventory,
ingredient recipes, suppliers, and purchase orders. - Payroll and staff
attendance. - Customer loyalty, points, and marketing campaigns. -
Online ordering website or customer mobile application. - Delivery
fleet/rider management and third-party delivery integrations. -
Reservations and waitlists. - Multiple branches and consolidated branch
reporting. - Advanced accounting, tax filing, and integrations with
payment gateways. - AI assistant or predictive analytics. - Subscription
billing automation. - Advanced cloud storage plans and customer-managed
backup controls.

## 6. Target users and roles

### Restaurant owner

Owns the workspace, configures the restaurant, manages staff, and
reviews business performance.

### Manager

Runs day-to-day operations and can access operational and reporting
features granted by the owner.

### Cashier

Creates orders, takes payments, and handles receipts.

### Waiter

Creates or updates orders and assigns dine-in orders to tables, subject
to permissions.

### Kitchen staff

Views kitchen tickets and updates preparation status. Kitchen users
should not need access to financial reports or restaurant settings.

Role names are product-level defaults. The permission model should be
explicit and extensible rather than relying only on hard-coded role-name
checks.

## 7. MVP functional requirements

### 7.1 Authentication and onboarding

-   Users can register and sign in.
-   Users can request password recovery and reset their password.
-   A new owner can create a restaurant workspace and provide its basic
    details.
-   An owner can invite a staff member using a secure invitation flow.
-   A user can belong to a restaurant workspace through a membership
    record.
-   Protected application routes require authentication and valid
    workspace membership.

### 7.2 Restaurant dashboard

-   Show a concise summary of today's orders and sales.
-   Show useful order-status counts.
-   Provide shortcuts to POS, orders, menu, and reports.
-   Display empty states when the restaurant has no activity.
-   Use the restaurant's configured timezone when calculating
    business-day totals.

### 7.3 Menu management

-   Create, view, edit, and archive categories.
-   Create, view, edit, and archive menu items.
-   Each item belongs to a category.
-   Store item name, description (optional), price, and availability.
-   Prevent unavailable/archived items from being added to new orders.
-   Preserve historical order item names and prices even if the menu
    changes later.

### 7.4 POS and order creation

-   Start a new order.
-   Add menu items and quantities.
-   Change quantities and remove items before submission.
-   Calculate subtotal and total consistently on the server.
-   Support dine-in and takeaway order types.
-   Require a table for dine-in orders.
-   Allow optional order notes.
-   Confirm an order and make it visible to the kitchen.
-   Prevent duplicate submission from creating duplicate orders.
-   Support cash payment in the initial release.
-   Generate a receipt view suitable for printing.

### 7.5 Order management

-   List orders with useful filters such as status, order type, and
    date.
-   View an individual order and its line items.
-   Show payment and preparation status separately.
-   Allow only valid status transitions.
-   Preserve an audit trail of important order status changes.

### 7.6 Kitchen display

-   Present active kitchen orders in a clear, high-visibility view.
-   Show order number, time, items, quantities, and notes.
-   Allow kitchen staff to move an order through the supported
    preparation states.
-   Remove completed/cancelled orders from the active queue while
    keeping them available in order history.
-   Kitchen updates should appear in the main application without
    requiring manual page refresh where practical.

### 7.7 Table management

-   Create and edit restaurant tables.
-   Show available and occupied states.
-   Assign a dine-in order to a table.
-   Release a table when its active order is completed or otherwise
    closed according to the agreed workflow.
-   Do not allow two active dine-in orders to occupy the same table
    unless a later product decision explicitly supports table sharing.

### 7.8 Staff management

-   View restaurant members.
-   Invite staff.
-   Assign supported roles/permissions.
-   Allow the owner to deactivate a membership.
-   Do not allow a user to grant permissions beyond their own authority.
-   Protect the last active owner from accidental removal or demotion.

### 7.9 Reports

-   Show sales totals for a selected date range.
-   Show order counts and average order value.
-   Break down sales by order type and payment method where data exists.
-   Provide daily and monthly summaries.
-   Clearly distinguish gross sales, discounts, refunds, and net
    collected amounts if/when those concepts are supported.
-   Do not label revenue as profit: ingredient costs and operating
    expenses are outside MVP.

### 7.10 Settings and profile

-   Allow authorized users to update basic restaurant information.
-   Store currency and timezone configuration; initial defaults are PKR
    and Asia/Karachi.
-   Allow a user to update their own profile details.
-   Keep security-sensitive account actions within Supabase Auth flows.

## 8. Non-functional requirements

-   Responsive layouts for desktop and tablet; mobile usability for
    owner-facing views.
-   Clear loading, empty, success, and error states.
-   Server-side validation for all important mutations.
-   Database constraints for data integrity.
-   Supabase Row Level Security (RLS) on tenant-owned tables.
-   No service-role key in browser/client code.
-   Secrets must be stored in environment variables.
-   Use server-authoritative prices and totals; never trust
    client-submitted totals.
-   Use accessible labels, keyboard focus states, and readable contrast.
-   Avoid unnecessary dependencies and costly infrastructure.
-   Log actionable errors without exposing sensitive data.

## 9. MVP success criteria

The MVP is ready for a pilot when: 1. An owner can register, create a
restaurant, and sign in. 2. The owner can add categories, menu items,
tables, and staff. 3. Authorized staff can create dine-in and takeaway
orders. 4. Orders appear in the kitchen display. 5. Kitchen staff can
update preparation status. 6. Cash payments can be recorded and receipts
can be printed. 7. Owners/managers can review daily and date-range sales
reports. 8. Automated tests verify tenant isolation and key order
workflows. 9. A user from one restaurant cannot read or modify another
restaurant's data. 10. The application has been tested with realistic
sample restaurant data.

## 10. Product principles

-   Prefer fewer steps over more configuration.
-   Use restaurant language, not technical jargon.
-   Make destructive actions deliberate and recoverable where possible.
-   Keep operational workflows fast.
-   Do not add a feature only because it is technically interesting.
-   Design for real staff behavior and validate assumptions with
    restaurant users.

## 11. Open decisions

These must be resolved before or during the relevant implementation
phase: - Whether delivery orders are included in the first pilot.
Current MVP baseline excludes delivery workflow. - Whether tax/service
charges are needed for the pilot restaurant. - Whether partial payments,
split bills, and refunds are required. - Receipt printer format and
hardware compatibility. - Exact role permission matrix. - Whether
kitchen display uses Supabase Realtime or controlled polling. - Final
subscription plans and pricing; not part of MVP implementation.
