# 05 — Component Specification

Build reusable components rather than duplicating markup across pages.

## 1. Global components
- `Container`: consistent max-width and horizontal gutters.
- `SectionHeading`: eyebrow, heading and optional supporting text.
- `PrimaryButton`
- `SecondaryButton`
- `IconButton`
- `StatusBadge`
- `Divider`
- `EmptyState`
- `ErrorState`
- `LoadingSkeleton`
- `ConfirmDialog`
- `FormField`

## 2. Marketing components
- `MarketingNavbar`
- `HeroSection`
- `FeatureHighlight`
- `FeatureSection`
- `DashboardPreview`
- `PricingCard`
- `PricingBillingToggle`
- `TestimonialCard`
- `TestimonialCarousel`
- `FinalCtaSection`
- `MarketingFooter`
- `NewsletterForm`

Keep the existing approved hero reference intact. Do not recreate it while implementing the remaining sections.

## 3. Application shell
- `AppSidebar`
- `AppTopbar`
- `UserMenu`
- `NotificationMenu`
- `PageHeader`
- `DateRangeFilter`
- `MetricCard`
- `ChartPanel`
- `DataTable`
- `SearchInput`
- `Pagination`
- `FilterBar`

## 4. Component behavior
Every interactive component must have a real behavior:
- Links navigate to valid routes.
- Buttons perform their stated action.
- Search filters the relevant dataset.
- Date filters update relevant queries and visualizations.
- Pagination changes the displayed records.
- Menus open, close and support keyboard interaction.
- Forms validate and show submission feedback.
- Disabled states must explain why an action is unavailable when useful.

Do not render decorative controls that look interactive but do nothing.

## 5. Icon rules
- Use Lucide icons consistently.
- Keep icon stroke weight and size consistent within a component family.
- Icons support labels; they do not replace important text.
- Avoid emoji in the product interface.
- Do not use arbitrary Unicode symbols as substitutes for icons.

## 6. Dashboard metric cards
Each metric card should include:
- Metric label
- Formatted value
- Optional comparison period/change only when computed from valid data
- Optional small icon
- Optional sparkline only when based on real data

Do not show percentage changes without a defined comparison period and calculation.

## 7. Orders table
The dashboard reference shows a recent-orders table with:
- Order number
- Customer
- Items
- Amount
- Status
- Time
- Row actions

The exact schema, status transitions, and available actions must follow the RMS product requirements and Supabase schema. Do not invent them in the UI.
