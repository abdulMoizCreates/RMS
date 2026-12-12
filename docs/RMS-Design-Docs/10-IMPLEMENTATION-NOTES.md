# 10 — Implementation Notes

## Landing page — hero and navigation (first pass)

### Implemented

- `MarketingNavbar`: wordmark, desktop navigation, primary "Get Started" link, mobile disclosure menu (Escape closes and returns focus to the trigger).
- `HeroSection`: badge, three-line headline with editorial serif accent, supporting copy, two actions, three capability highlights, arch-framed food image and a kitchen-status card.
- Shared primitives: `Container`, `Button` (`buttonVariants`), `Badge`, `SectionHeading`, `Logo`.
- Tailwind theme tokens from `02-DESIGN-TOKENS.md`, Inter + Instrument Serif via `next/font`, reduced-motion base styles.

### Content decisions

- The reference's "+40% Business Growth" card and "Track Sales & Profit / Control Inventory" strip were not copied. The reference contains unsupported claims and features outside MVP scope (profit, inventory). The hero instead shows kitchen status and MVP capabilities: orders & billing, staff & roles, sales reports.
- "Start Free Trial" was not used because a free trial is not an approved product decision. The primary action is "Get Started".

### Temporary assets and pending wiring

- The AI image generator was unavailable (`Invalid credential`). `client/public/images/hero-dish.jpg` is a temporary crop of the approved hero reference's photography. It must be replaced with approved production photography before launch.
- Navigation anchors (`#features`, `#pricing`, `#about`) now resolve to built sections; `#contact` remains pending. `/register` and `/login` now exist.
- No pricing, testimonial, rating or customer data is displayed.

### Verification

- `npm run lint`, `npm run build` pass.
- Screenshots reviewed at 1440×900, 834×1112 and 390×844; no horizontal overflow at 390px; mobile menu opens and closes.
- Screenshot helper: `client/scripts/screenshot.mjs` (Playwright).

## Features section

- `FeaturesSection`: editorial split layout; restaurant interior photograph with an overlapping plated-food detail, eyebrow, headline with italic serif accent, supporting copy, four MVP feature highlights and a "Get Started" action.
- Features are limited to approved MVP capabilities: order & billing, kitchen display, table management, sales reports.
- Images `restaurant-interior.jpg` and `plated-dish.jpg` are temporary crops from the approved features reference. Replace with production photography before launch.

## Insights section

- `InsightsSection`: left narrative with eyebrow, headline, supporting copy, three benefits and a "Get Started" action; right side is a composed dashboard preview.
- `DashboardPreview` is built from real markup (sidebar, KPI cards, SVG sales chart, order-status row, new-order card). It carries a visible "Sample data" chip and contains no fabricated growth percentages. The floating new-order card is hidden below the `sm` breakpoint so it does not cover the order-status row on phones.
- Chart is inline SVG rather than Recharts: deterministic, no client-side chart runtime, no animation.
- Verified at 1440×900, 834×1112 and 390×844; no horizontal overflow at 390px.

### Pending: pricing content

- `04-PAGE-STRUCTURE.md` and the product PRD state that pricing, plans and discounts in the reference are placeholders and must not be published until approved.
- Per user direction, the section is built with the reference plan structure and **sample monthly rates** (Rs 2,499 / 4,999 / 7,999) while every listed capability is a real MVP feature: dashboard, orders and cash billing, menu, kitchen display, tables, reports, staff roles, order history and restaurant settings.
- The section carries a visible note that sample rates and account limits are placeholders pending approval. No free trial, yearly discount or "Most Popular" claim is shown.
- Staff-account counts are placeholders shown only to illustrate plan packaging.

## Why RMS section

- Replaces fabricated testimonials, quotes, ratings and customer counts, as permitted by `04-PAGE-STRUCTURE.md`.
- Factual four-part value grid: one connected service, kitchen communication, role-based access and sales reports. Uses `id="about"`, so the navbar About link now resolves.
- No carousel, rating, customer story or customer imagery is shown.

## Final CTA and footer

- `FinalCtaSection`: warm-surface banner with heading, supporting copy, Get Started / Explore Features actions, three MVP assurance points and `cta-dish.jpg` as the supporting visual. The reference's "24/7 Support", "Secure & Reliable" and "Setup in Minutes" claims were not used because they are unconfirmed.
- `MarketingFooter`: wordmark, tagline, Product links (Features, Insights, Pricing), Company link (About), Account link (Get Started) and copyright. Social accounts, newsletter signup and legal pages were omitted because they do not exist yet; adding them would create dead links or fake submissions.

### Pending wiring

- The navbar `#contact` link still has no destination. A contact section or page should be added once a real contact channel is approved.
- `/register` and `/login` now exist. Post-auth destinations (`/onboarding` after sign-up with a session, `/app/dashboard` after sign-in) are planned routes that are not built yet.

### Additional temporary assets

- `cta-dish.jpg` is a temporary crop from the approved final-CTA reference. Replace with production photography before launch.

## Verification (all landing sections)

- `npm run lint` and `npm run build` pass.
- Screenshots reviewed at 1440×900, 834×1112 and 390×844; no horizontal overflow at 390px.
- Fixed a Next.js 16 prerender error caused by reading `new Date()` in the footer; the copyright year is now a constant.

## Authentication screens

- `/login` and `/register` exist under the `(auth)` route group with a shared split layout: brand/form on the left, restaurant image with product copy on the right (image panel hidden below `lg`).
- Forms are client components using React 19 `useActionState`; submissions run through server actions in `src/app/(auth)/actions.ts`.
- Validation uses Zod on the server: name, email format, password length and password confirmation. Field errors render next to inputs, inputs expose `aria-invalid`/`aria-describedby`, and entered values are preserved after a failed submission.
- Passwords are never logged. Fields use appropriate `autocomplete` values.
- Supabase Auth is wired through `@supabase/ssr` (`src/lib/supabase/server.ts`), creating the session in cookies.
- When Supabase environment variables are absent, submission returns a clear configuration message instead of a fake success state. Registration with email confirmation enabled shows a "check your email" notice; a session redirects to the planned `/onboarding` route, and sign-in redirects to the planned `/app/dashboard` route.
- Password reset is complete: `/forgot-password` requests a Supabase reset email, `/reset-password` sets the new password, and `/auth/callback` safely exchanges the emailed code (only same-site `next` paths are allowed).
- `src/proxy.ts` refreshes the Supabase session on `/app/*` and `/onboarding/*`, redirects signed-out visitors to `/login`, and sends signed-in visitors away from `/login` and `/register`. It no-ops when Supabase env vars are absent.
- `/login` renders per request (`instant = false`) so proxy redirects and `/login?authError=…` notices are never cached. Auth errors map to friendly copy instead of echoing raw query strings.
- Deliberately omitted until they are real: social sign-in, terms/privacy checkbox, and any newsletter/consent copy. Password reset requires an actual Supabase project before it can be tested end to end.
- The right-panel photograph is the temporary `restaurant-interior.jpg` reference crop.

### Verification (auth)

- Empty submissions on `/login`, `/register`, `/forgot-password` and `/reset-password` show field-level errors and preserve values.
- Valid submissions with no Supabase configuration show the configuration notice without resetting the form.
- `/login?authError=link_invalid` renders the expired-link message in the error style.
- `npm run lint`, `tsc --noEmit` and `npm run build` pass. `/register`, `/forgot-password` and `/reset-password` are static; `/login` and `/auth/callback` are dynamic.
- Checked all four auth screens at 1440×900, 834×1112 and 390×844; no horizontal overflow on mobile.
- The reset flow cannot be exercised until Supabase credentials exist: email delivery, code exchange, session refresh and the protected-route redirect are wired but unverified.
