# Walking Skeleton — Folio

**Phase:** 1
**Generated:** 2026-06-04

## Capability Proven End-to-End

A visitor loading the home page sees the Education section rendered from `app/data/education.ts`, proving the project's full content slice: typed static data → typed card component → section mapper → App Router page → server-rendered HTML.

> Note: the Next.js scaffold (framework, build, lint, fonts, analytics, deployment) already existed before Phase 1. The skeleton this phase proves is the project's repeating content pattern — the unit every subsequent section (Skills, Contact) is built from.

## Architectural Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Framework | Next.js 15 App Router, React 19, TypeScript (strict) | Existing project foundation; server-rendered static portfolio |
| Data layer | Static typed TypeScript arrays in `app/data/*`, exported via `app/data/index.ts` barrel | No DB/CMS for a single-owner static portfolio; content lives in version control |
| Styling | Tailwind CSS v4 utility classes only; `--accent` / `--accent-muted` custom properties | Project constraint — no CSS modules or styled-components |
| Component shape | Functional components `FC<PropsType>` with co-located `*.types.ts`; default export | Established codebase convention |
| Imports | `@/app/` path alias; barrel `index.ts` at each directory level | Established codebase convention |
| Deployment target | Vercel (production = `main`, working branch = `dev`) | Existing deployment setup |
| Directory layout | `app/ui/components/{cards,sections}/<name>/index.tsx` + barrel re-exports | Existing structure — sections map data arrays into cards |

## Stack Touched in Phase 1

- [x] Project scaffold — pre-existing (Next.js 15, Tailwind v4, ESLint, Turbopack)
- [x] Routing — home page route `app/page.tsx` renders the new section
- [ ] Database — N/A (static portfolio, no DB); data read is from typed module `app/data/education.ts`
- [x] UI — EducationCard + EducationSection wired to static data and rendered on the page
- [x] Deployment — `npm run build` passes; `npm run dev` serves the page locally

## The Repeating Pattern (Skeleton Unit)

Every content section in this project follows this slice, established/proven by Phase 1:

1. **Type** — `<feature>.types.ts` defines the props interface (e.g., `educationProps`).
2. **Data** — `app/data/<feature>.ts` exports a typed array, re-exported from `app/data/index.ts`.
3. **Card** — `app/ui/components/cards/<feature>/index.tsx` renders one entry as `FC<...Props>`, re-exported from `app/ui/components/cards/index.ts`.
4. **Section** — `app/ui/components/sections/<feature>/index.tsx` renders `<section id="<feature>">` mapping the data array into cards, re-exported from `app/ui/components/sections/index.ts`.
5. **Page** — `app/page.tsx` renders the section in the main column; the sidebar IntersectionObserver auto-tracks any `section[id]`.

## Out of Scope (Deferred to Later Slices)

- Skills section and `app/data/skills.ts` — Phase 2
- Contact form UI and Resend email delivery (`RESEND_API_KEY`, Route Handler) — Phase 3
- Education nav link in the sidebar — explicitly excluded (D-03); sidebar stays About / Experience / Projects
- Tech pills, body text, or external links on education cards — not in the education data shape (D-01)
- Certifications section — out of scope for this milestone (already commented out)

## Subsequent Slice Plan

Each later phase adds one vertical slice on top of this skeleton without altering its architectural decisions:

- **Phase 2 — Skills:** New `app/data/skills.ts` + SkillsSection grouping skill pills by category, rendered on the home page.
- **Phase 3 — Contact:** Contact form UI on `/contact` + server-side Next.js Route Handler delivering email via Resend to `mail@m-bastos.com`, with a success-state replacement. Introduces the project's first server boundary and secret (`RESEND_API_KEY`).
