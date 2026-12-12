# 04 — Page Structure

This document records the currently approved reference structure. It does not define unapproved business rules or backend behavior.

## A. Public landing page

The navbar and hero are already designed separately. Do not regenerate or duplicate them when building the remaining sections.

### 1. Features / Introduction
Reference composition:
- Editorial split layout.
- Left: restaurant interior photograph with a smaller plated-food photograph overlapping it.
- Right: eyebrow label, headline, supporting copy and four feature highlights.
- Feature themes shown in the reference: POS, real-time inventory, analytics and staff management.
- CTA: Explore All Features.
Implementation notes:
- Recreate the composition with actual layout and image elements.
- Use real product capability names and descriptions once confirmed.
- Do not use the screenshot as a full-section background.

### 2. Real-time Insights
Reference composition:
- Left: heading, explanatory copy and three benefits.
- Right: dashboard preview with metric cards, sales chart, category breakdown and a new-order notification.
- CTA: Explore Dashboard.
Implementation notes:
- The dashboard preview must be composed from real UI components, not a flattened screenshot.
- Do not hardcode invented sales values in production.
- Use realistic development fixtures only when clearly identified as demo data.

### 3. Pricing
Reference composition:
- Centered heading and supporting copy.
- Monthly/yearly selector.
- Three plan cards: Starter, Pro and Enterprise.
- Middle plan visually emphasized.
- Feature lists and plan-specific CTAs.
Implementation notes:
- All displayed prices, billing periods, included features and discounts in the generated reference are placeholders.
- Do not publish pricing until product owners approve it.
- Do not claim a free trial, discount or plan capability unless it is confirmed.

### 4. Testimonials
Reference composition:
- Centered editorial heading and short supporting copy.
- Restaurant photograph on the left.
- Large testimonial card with quote and customer attribution.
- Rating/summary and carousel controls.
Implementation notes:
- Names, restaurant names, quotes, ratings and customer counts in the generated image are fictional placeholders.
- Do not publish fabricated testimonials or ratings.
- If verified testimonials are unavailable, replace this section with a factual “Why restaurants choose RMS” section or hide it until real content exists.

### 5. Final CTA
Reference composition:
- Large warm-surface banner with text on the left and plated-food photography on the right.
- Strong headline, supporting copy, primary and secondary CTAs.
- Compact trust/benefit row.
Implementation notes:
- Confirm support availability, security claims and setup-time claims before displaying them.
- Keep CTA destinations connected to real application routes or contact workflows.

### 6. Footer
Reference composition:
- Left: RMS wordmark, concise tagline and social links.
- Center: Product, Company and Resources link groups.
- Right: newsletter signup.
- Bottom: copyright and legal links.
Implementation notes:
- Only show real social accounts, working links and implemented legal pages.
- Newsletter form must have real submission handling and consent/privacy treatment.
- Do not show dead links or fake signup success.

## B. Authenticated application — Admin Dashboard

### Desktop shell
- Dark espresso sidebar.
- Top utility bar with search, notifications and signed-in user menu.
- Main content area on a light warm canvas.
- Consistent panel alignment and restrained borders.

### Sidebar modules shown in the reference
- Dashboard
- Orders
- Menu
- Inventory
- Staff
- Analytics
- Settings
- Upgrade/plan prompt (only if subscription functionality exists)
- Log out

Do not assume these are the final permission rules. Navigation visibility must follow actual role/permission configuration.

### Dashboard overview
The generated reference includes:
- Welcome greeting and date-range control.
- KPI cards: Total Sales, Total Orders, Active Tables, Average Rating.
- Sales analytics chart with date-range options.
- Sales by category chart.
- Recent orders table.
- Restaurant status panel with hours and occupied tables.
- Optional food/menu promotional visual.

Implementation notes:
- Query actual Supabase data.
- Do not hardcode example values, chart series, order rows, rating or occupancy.
- If a metric is not currently tracked, omit it or show a clear unavailable state.
- Date filters must affect every relevant metric and chart consistently.
- Use the correct timezone and currency formatting configured for the restaurant.
- Do not expose customer or staff information to unauthorized roles.

## C. Other application modules
Orders, Menu, Inventory, Staff, Analytics and Settings are listed as navigation destinations, but their detailed page designs and workflows have not yet been approved. Do not invent their full UI or business logic based solely on the dashboard sidebar. Build them only from confirmed requirements and dedicated references/specifications.
