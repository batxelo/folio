<!-- refreshed: 2026-06-04 -->
# Architecture

**Analysis Date:** 2026-06-04

## System Overview

```text
┌─────────────────────────────────────────────────────────────┐
│                    Page Routes (App Router)                  │
│  `app/page.tsx` (home) | `app/contact/page.tsx` | archive   │
└──────────────┬───────────────────────┬───────────────────────┘
               │                       │
               ▼                       ▼
┌─────────────────────────────────────────────────────────────┐
│                   UI Component Layer                         │
│     `app/ui/components/` + `app/ui/layout/`                 │
│  Sections: about, experience, projects, etc.                │
│  Cards: project, experience, certification, education       │
│  Layout: sidebar, footer, navlink                           │
└──────────────┬───────────────────────┬───────────────────────┘
               │                       │
               ▼                       ▼
┌──────────────────────────┐  ┌─────────────────────────────┐
│   Data Layer             │  │  Styling & Layout           │
│  `app/data/`             │  │  Tailwind CSS v4            │
│  - experience.ts         │  │  CSS Modules (globals.css)  │
│  - projects.ts           │  │  next/font (Geist fonts)    │
│  - education.ts          │  │  next/image                 │
│  - certifications.ts      │  │                             │
│  - index.ts (barrel)     │  │  App Shell                  │
└──────────────────────────┘  │  `app/layout.tsx`           │
                              │  Analytics, Metadata        │
                              └─────────────────────────────┘
```

## Component Responsibilities

| Component | Responsibility | File |
|-----------|----------------|------|
| Home Page | Assembles sidebar + main content sections (about, experience, projects, footer) | `app/page.tsx` |
| Root Layout | HTML structure, fonts, metadata, analytics injection | `app/layout.tsx` |
| Sidebar | Sticky navigation, hero name/title, social links, IntersectionObserver scroll tracking | `app/ui/layout/sidebar/index.tsx` |
| Sections | Container components for each portfolio area (about, experience, projects) | `app/ui/components/sections/*/` |
| Cards | Content display: experience rows, project cards, certification cards | `app/ui/components/cards/*/` |
| Links | Styled external/internal link wrapper with newTab control | `app/ui/components/plink/index.tsx` |
| Tech Pills | Small badge/tag for displaying technologies | `app/ui/components/techpill/index.tsx` |
| Data Objects | Static content arrays for experience, projects, education, certifications | `app/data/*` |

## Pattern Overview

**Overall:** Presentational Component Pattern with Static Data

**Key Characteristics:**
- Static portfolio content (no database or dynamic data fetching)
- Flat component hierarchy with barrel exports for convenient importing
- Type-safe props via co-located `.types.ts` files
- Absolute imports via `@/` alias for all internal paths
- Client-side interactivity (IntersectionObserver for scroll tracking, state management)
- Server-rendered pages with selective client components (`"use client"`)

## Layers

**Page Layer:**
- Purpose: Next.js App Router pages and root layout; entry points for each route
- Location: `app/page.tsx`, `app/layout.tsx`, `app/contact/page.tsx`, `app/archive/page.tsx`
- Contains: Route handlers, metadata definitions, Analytics injection
- Depends on: UI components, data exports
- Used by: Next.js router directly

**Layout Layer:**
- Purpose: Persistent page frame (sidebar, footer) and navigation structure
- Location: `app/ui/layout/`
- Contains: Sidebar (header), Footer, NavLink components
- Depends on: Data (for nav links), utility components (cards, links)
- Used by: Page components

**Component Layer:**
- Purpose: Reusable UI building blocks (sections, cards, utilities)
- Location: `app/ui/components/`
- Contains: Section wrappers (about, experience, projects), card variants, styled links, tech pills
- Depends on: Data, Next.js utilities (Image, Link), Tailwind CSS
- Used by: Page and section components

**Data Layer:**
- Purpose: Static content definitions for portfolio items
- Location: `app/data/`
- Contains: TypeScript arrays of experience, projects, education, certifications
- Depends on: Type definitions (co-located in each data file or component)
- Used by: Section components to populate content

**Styling Layer:**
- Purpose: Global styles and responsive layout framework
- Location: `app/globals.css`, Tailwind CSS via `tailwind.config.js` (implicit)
- Contains: CSS custom properties (--accent, --accent-muted), responsive grid/flex layouts
- Depends on: Next.js fonts (Geist), Tailwind utility classes
- Used by: All components via className attributes

## Data Flow

### Primary Request Path

1. User navigates to `/` (`app/page.tsx`)
2. Root layout (`app/layout.tsx`) applies global metadata, fonts, and wraps page with Analytics
3. Home page assembles Sidebar + main sections:
   - Sidebar component (`app/ui/layout/sidebar/index.tsx`) renders hero, nav links, social cards
   - Main content renders stacked sections: AboutSection → ExperienceSection → ProjectsSection → Footer
4. Each section component imports typed data array (`app/data/*`) and maps over it with card components
5. Cards (ProjectCard, XpCard, etc.) receive props and render with Tailwind classes
6. Sidebar IntersectionObserver tracks scroll position and highlights active nav link

**File references:**
- Entry point: `app/page.tsx:4-20`
- Layout shell: `app/layout.tsx:43-55`
- Sidebar tracking: `app/ui/layout/sidebar/index.tsx:17-41`
- Section mapping: `app/ui/components/sections/experience/index.tsx:9-24`

### Secondary Route Paths

**Contact Page** (`/contact`):
- Route: `app/contact/page.tsx`
- Current status: Stub (placeholder div)

**Archive Page** (`/archive`):
- Route: `app/archive/page.tsx`
- Purpose: Full project list (ProjectsSection shows only 4 items with link to archive)

**State Management:**
- Sidebar scroll tracking: Local React state (`useState`) + `useEffect` IntersectionObserver hook
- No global state (Redux, Context API, Zustand)
- No server-side state or session management

## Key Abstractions

**Section Component Pattern:**
- Purpose: Container wrapper for thematic portfolio sections
- Examples: `app/ui/components/sections/about/`, `app/ui/components/sections/experience/`, `app/ui/components/sections/projects/`
- Pattern: Render section element with id, import data array, map over items with card component, optional link at bottom

**Card Component Pattern:**
- Purpose: Display individual items (project, experience, certification)
- Examples: `app/ui/components/cards/project/`, `app/ui/components/cards/experience/`, `app/ui/components/cards/certification/`
- Pattern: Functional component with FC<Props> type signature, receive data via props, render with Tailwind classes and nested elements

**Typed Props Pattern:**
- Purpose: Type safety for component props
- Examples: `app/ui/components/cards/project/project.types.ts`, `app/ui/layout/navlink/navlink.types.ts`
- Pattern: Export interface/type in co-located `.types.ts` file, import into component

**Barrel Exports Pattern:**
- Purpose: Simplify imports from nested directories
- Examples: `app/ui/index.ts`, `app/ui/components/index.ts`, `app/ui/components/cards/index.ts`
- Pattern: Re-export all components from submodules, allows `import { Sidebar, ProjectCard } from "@/app/ui"`

## Entry Points

**Home Page:**
- Location: `app/page.tsx`
- Triggers: Navigation to `/`, direct page load
- Responsibilities: Assemble layout (Sidebar + main sections), determine visible sections

**Root Layout:**
- Location: `app/layout.tsx`
- Triggers: All page renders (wraps every route)
- Responsibilities: Apply metadata (title, OG tags, Twitter card), inject fonts (Geist Sans, Geist Mono), embed Analytics

**Sidebar Component:**
- Location: `app/ui/layout/sidebar/index.tsx`
- Triggers: Render on home page
- Responsibilities: Display hero (name, title, bio), render navigation links, render social media cards, track scroll position with IntersectionObserver

## Architectural Constraints

- **Threading:** Single-threaded JavaScript event loop (browser runtime). IntersectionObserver runs on main thread.
- **Global state:** No global state containers. Sidebar maintains local state via useState. All data is immutable (imported arrays).
- **Circular imports:** None detected. Data layer only imports types; no circular dependencies between ui/ and data/.
- **Static content:** Portfolio data is static (no CMS, no database). Content updates require code changes.
- **Client interactivity:** Only the Sidebar uses client-side React hooks (`"use client"` directive). All other components are server-rendered.
- **Build-time metadata:** Metadata defined in `app/layout.tsx` as a static export (Next.js metadata API).

## Anti-Patterns

### Hardcoded Links in Sidebar

**What happens:** Navigation links, social media paths (GitHub, Kaggle), and nav link list are hardcoded in `app/ui/layout/sidebar/index.tsx:12-51`

**Why it's wrong:** Maintenance burden; changing social links or nav structure requires editing component file. Links should live in data layer for consistency.

**Do this instead:** Move `navlinkList` and `reachMeList` to `app/data/navigation.ts`, import as data, render the same way sections render data arrays. Keeps component logic separate from content.

### Missing Favicon & Social Metadata

**What happens:** Root layout (`app/layout.tsx`) defines metadata but has no `favicon`, `appleTouchIcon`, or alternate link tags for social media cards.

**Why it's wrong:** SEO and social sharing are incomplete. OG image is referenced (`/og-image.png`) but no favicon configured. Browser console may show 404 for /favicon.ico.

**Do this instead:** Add `favicon: '/favicon.ico'` and `appleTouchIcon: '/apple-touch-icon.png'` to metadata export. Ensure referenced assets exist in `/public/`.

### Conditional Rendering via Comments

**What happens:** CertificationsSection and EducationSection are commented out in `app/page.tsx:14,16`

**Why it's wrong:** Dead code in production build. Unclear intent (disabled for now? permanently removed?).

**Do this instead:** If sections will be added later, use a feature flag (e.g., `const SHOW_CERTIFICATIONS = false;`) or environment variable. Remove comments.

### Inline Props Lists in Section Components

**What happens:** ExperienceSection spreads all experience item properties as individual props to XpCard (`app/ui/components/sections/experience/index.tsx:11-22`)

**Why it's wrong:** Brittle. If experience.ts schema changes, all spreading locations must update. Props list is long and hard to verify completeness.

**Do this instead:** Pass the entire item object as a single prop: `<XpCard key={item.title} item={item} />`. Card destructures internally.

## Error Handling

**Strategy:** Minimal error handling (static content + no dynamic data fetching reduces risk)

**Patterns:**
- No try/catch blocks observed in components (no async operations)
- No error boundaries defined
- Sidebar IntersectionObserver silently fails if sections lack `id` attribute (observer loops, sets active to empty string)
- No validation of data shape before rendering (relies on TypeScript at build time)

## Cross-Cutting Concerns

**Logging:** Not implemented. No console statements in components (except implicit Next.js build logs).

**Validation:** TypeScript type checking only. No runtime validation of data arrays or props.

**Authentication:** Not applicable (portfolio site with no auth requirements).

**Analytics:** Vercel Analytics embedded in root layout (`app/layout.tsx:51`). No custom event tracking observed.

---

*Architecture analysis: 2026-06-04*
