# Folio — Personal Portfolio Site

## What This Is

Marcelo Bastos's personal portfolio site — a static Next.js app showcasing projects, work experience, and professional background. It's the public face of his career, aimed at recruiters and potential clients.

## Core Value

A visitor can quickly understand who Marcelo is, what he's built, and how to reach him.

## Requirements

### Validated

- ✓ Home page with sticky sidebar, scroll-tracking nav, and main content sections — existing
- ✓ Projects section with project cards listing tech stack, year, and company — existing
- ✓ Experience section with role cards — existing
- ✓ About section — existing
- ✓ Social links in sidebar (GitHub, LinkedIn, etc.) — existing
- ✓ Contact page route (`/contact`) — existing (stub)
- ✓ Dark, minimal design with CSS custom property accent color system — existing

### Active

- [ ] **CONTACT-01**: Contact form with Name, Email, Subject, and Message fields on the contact page
- [ ] **CONTACT-02**: Form submissions delivered to owner's inbox via Resend API
- [ ] **CONTACT-03**: Success message replaces the form after a successful submission
- ✓ **SKILLS-01**: Skills section on the home page, skills grouped by category displayed as pills — Validated in Phase 2
- ✓ **SKILLS-02**: Skills data file with sensible defaults derived from existing project/experience stack — Validated in Phase 2
- [ ] **EDU-01**: Education section built out using existing data and card component
- [ ] **EDU-02**: Education section visible on the home page (uncommented in `page.tsx`)

### Out of Scope

- User authentication — single-owner static portfolio, no multi-user use case
- CMS or admin dashboard — content managed directly in `app/data/` TypeScript files
- Blog — not part of this initiative
- Certifications section — already exists, currently commented out; not in scope here

## Context

- **Stack**: Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, deployed on Vercel
- **Existing patterns**: Tailwind utility classes only, `@/app/` path alias, barrel exports (`index.ts`), co-located props types (`.types.ts`), `"use client"` only where interactivity is needed
- **Education**: Data exists in `app/data/education.ts`, card component exists, section is a stub (`<div>EducationSection</div>`) and commented out in `page.tsx`
- **Skills**: Phase 2 complete — `SkillsSection` live on home page between Experience and Projects, data in `app/data/skills.ts`
- **Contact page**: Route exists at `app/contact/page.tsx` but is a stub (`<div>ContactPage</div>`)
- **Email**: Resend API requires `RESEND_API_KEY` env var; destination is `mail@m-bastos.com`

## Constraints

- **Tech stack**: Next.js 15, React 19, TypeScript, Tailwind CSS v4 — no CSS modules, no styled-components
- **Email delivery**: Resend API (server-side Next.js Route Handler); requires `RESEND_API_KEY` on Vercel
- **Styling**: Tailwind utility classes only; respect existing `--accent` and `--accent-muted` custom properties
- **Imports**: `@/app/` alias for all internal imports

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Resend for email delivery | Simple API, first-class Next.js/Vercel integration, free tier sufficient for portfolio contact volume | — Pending |
| Skills grouped by category | Better readability than a flat list; matches standard portfolio pattern | 3 categories: Languages, Frameworks & Libraries, Tools & Platforms |
| Sensible default skills from existing data | User wants pre-populated content derived from project/experience tech stack (Next.js, TypeScript, Python, SwiftUI, PHP, etc.) | 10 skills across 3 categories in `app/data/skills.ts` |
| Route Handler for form submission | Keeps API key server-side; Next.js App Router native pattern | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-06-05 after Phase 2 (skills) completion*
