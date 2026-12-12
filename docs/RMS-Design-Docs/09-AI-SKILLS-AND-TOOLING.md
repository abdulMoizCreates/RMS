# 09 — AI Skills and Tooling

This document records the design/build skills and core dependencies available to the coding agent for the RMS project.

## 1. Installed skills

Skills are project-local and discovered by OpenCode from `.opencode/skills/<id>/SKILL.md`.

| Skill ID | Purpose | Source |
|---|---|---|
| `frontend-design` | Distinctive visual direction, typography and avoiding templated UI | `anthropics/skills` |
| `canvas-design` | Static visual art: posters, graphics, PNG/PDF design pieces | `anthropics/skills` |
| `theme-factory` | Theme generation and consistent color/type application | `anthropics/skills` |
| `webapp-testing` | Browser verification and screenshots via Playwright | `anthropics/skills` |
| `ui-ux-pro-max` | UI/UX guidance: styles, palettes, font pairings, UX rules, GSAP motion presets, chart types, stack guidance | `nextlevelbuilder/ui-ux-pro-max-skill` |
| `ui-styling` | Tailwind CSS + accessible component implementation patterns | `nextlevelbuilder/ui-ux-pro-max-skill` |
| `design-system` | Token architecture (primitive → semantic → component) and component specs | `nextlevelbuilder/ui-ux-pro-max-skill` |
| `design` | Brand identity, icons, logos, banners and other graphic assets | `nextlevelbuilder/ui-ux-pro-max-skill` |
| `banner-design` | Hero, social, ad and print banner compositions | `nextlevelbuilder/ui-ux-pro-max-skill` |

Pinned source commits:

- `anthropics/skills` — `c82f95bc9d46711013adb11f692bcd915f559ce0`
- `nextlevelbuilder/ui-ux-pro-max-skill` — `24355cfcc5296872bd9ebda9fe523f8b92230075`

Skills are guidance only. They do not override `01`–`08` of this design documentation or the product docs in `docs/RestaurantOS_MVP_Product_Docs`.

## 2. How to use them for RMS

- Use `frontend-design` before starting a new page or section for aesthetic direction.
- Use `ui-ux-pro-max` and `ui-styling` while implementing components, responsive layouts, charts and interaction states.
- Use `design-system` when extending the token layer or adding shared components.
- Use `design` / `banner-design` / `canvas-design` only for supporting graphics, never to invent product claims or fake metrics.
- Use `webapp-testing` to verify pages at desktop, tablet and mobile sizes.

## 3. Core application stack

| Layer | Choice |
|---|---|
| Framework | Next.js (App Router) + React + TypeScript |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Class utilities | `clsx` + `tailwind-merge` |
| Component variants | `class-variance-authority` |
| Motion | `motion` (respect `prefers-reduced-motion`) |
| Charts | `recharts` (real data only) |
| Validation | `zod` |
| Backend | Supabase (`@supabase/supabase-js`, `@supabase/ssr`) |

## 4. Rules

- Do not add animation or chart libraries beyond what a screen needs.
- Do not copy generated reference screenshots as page backgrounds.
- Do not publish placeholder pricing, testimonials, ratings or metrics.
- Keep the approved palette and typography tokens defined in `02-DESIGN-TOKENS.md`.
