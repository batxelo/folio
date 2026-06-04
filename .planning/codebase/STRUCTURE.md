# Codebase Structure

**Analysis Date:** 2026-06-04

## Directory Layout

```
folio/
├── app/                          # Next.js App Router application
│   ├── page.tsx                  # Home page (home route)
│   ├── layout.tsx                # Root layout (applied to all pages)
│   ├── not-found.tsx             # 404 fallback
│   ├── contact/                  # Contact page route
│   │   └── page.tsx              # /contact page
│   ├── archive/                  # Archive page route
│   │   └── page.tsx              # /archive page
│   ├── data/                     # Static portfolio content
│   │   ├── index.ts              # Barrel export (re-exports all data)
│   │   ├── experience.ts          # Work experience array
│   │   ├── projects.ts           # Projects array
│   │   ├── education.ts          # Education array
│   │   └── certifications.ts     # Certifications array
│   ├── ui/                       # UI components
│   │   ├── index.ts              # Barrel export (exports layout + components)
│   │   ├── components/           # Feature components
│   │   │   ├── index.ts          # Barrel export (exports cards, sections, utilities)
│   │   │   ├── cards/            # Card component variants
│   │   │   │   ├── index.ts      # Barrel export
│   │   │   │   ├── project/      # Project card
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   ├── project.types.ts
│   │   │   │   │   └── row/      # Project row variant
│   │   │   │   ├── experience/   # Experience/work card
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   └── experience.types.ts
│   │   │   │   ├── certification/# Certification card
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   └── certification.types.ts
│   │   │   │   ├── education/    # Education card
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   └── education.types.ts
│   │   │   │   └── socialMedia/  # Social media icon card
│   │   │   │       ├── index.tsx
│   │   │   │       └── socialmedia.types.ts
│   │   │   ├── sections/         # Page section containers
│   │   │   │   ├── index.ts      # Barrel export
│   │   │   │   ├── about/        # About section
│   │   │   │   │   └── index.tsx
│   │   │   │   ├── experience/   # Experience section (maps experience data)
│   │   │   │   │   └── index.tsx
│   │   │   │   ├── projects/     # Projects section (maps projects data)
│   │   │   │   │   └── index.tsx
│   │   │   │   ├── education/    # Education section
│   │   │   │   │   └── index.tsx
│   │   │   │   └── certifications/# Certifications section
│   │   │   │       └── index.tsx
│   │   │   ├── plink/            # Styled external link wrapper
│   │   │   │   ├── index.tsx
│   │   │   │   └── plink.types.ts
│   │   │   ├── skill/            # Skill pill component
│   │   │   │   ├── index.tsx
│   │   │   │   └── skill.types.ts
│   │   │   └── techpill/         # Tech/technology tag pill
│   │   │       ├── index.tsx
│   │   │       └── techpill.types.ts
│   │   └── layout/               # Layout components (persistent frame)
│   │       ├── index.ts          # Barrel export
│   │       ├── sidebar/          # Left sidebar (header, nav, social)
│   │       │   ├── index.tsx
│   │       │   └── sidebar.types.ts
│   │       ├── footer/           # Footer component
│   │       │   └── index.tsx
│   │       └── navlink/          # Navigation link in sidebar
│   │           ├── index.tsx
│   │           └── navlink.types.ts
│   ├── lib/                      # Utilities (currently empty)
│   ├── globals.css               # Global styles and CSS custom properties
│   ├── robots.ts                 # robots.txt generation
│   ├── sitemap.ts                # sitemap.xml generation
│   ├── manifest.json             # PWA manifest
│   └── opengraph-image.tsx       # Dynamic OG image generation
├── public/                       # Static assets
│   ├── github.svg                # Social media logos
│   ├── kaggle.svg
│   ├── og-image.png              # Open Graph preview image
│   ├── favicon.ico               # (may not exist — see CONCERNS)
│   └── [other assets]
├── .planning/                    # Planning & documentation
│   └── codebase/                 # Codebase analysis documents
├── tsconfig.json                 # TypeScript configuration (path aliases)
├── next.config.ts                # Next.js configuration
├── tailwind.config.js            # Tailwind CSS configuration (implicit)
├── eslint.config.mjs             # ESLint rules
├── postcss.config.mjs            # PostCSS config (for Tailwind)
├── package.json                  # Dependencies, scripts
├── package-lock.json             # Locked dependency versions
├── CLAUDE.md                     # Project instructions (checked into git)
├── readme.md                     # Project README
└── .gitignore                    # Git ignore rules
```

## Directory Purposes

**`app/`:**
- Purpose: Next.js App Router source (all pages, components, data)
- Contains: Page routes, UI components, static data, global styles
- Key files: `page.tsx` (home), `layout.tsx` (root), `data/` (content), `ui/` (components)

**`app/page.tsx` & routes (`app/contact/`, `app/archive/`):**
- Purpose: Page-level components; Next.js treats these as routes
- Contains: Layout assembly, section composition, metadata (if needed)
- Key files: `app/page.tsx` (home), `app/contact/page.tsx` (contact stub), `app/archive/page.tsx` (archive)

**`app/data/`:**
- Purpose: Static portfolio content definitions
- Contains: TypeScript arrays of experience, projects, education, certifications
- Key files: `index.ts` (barrel re-export), `experience.ts`, `projects.ts`, `education.ts`, `certifications.ts`
- Updates: Edit these files to change portfolio content

**`app/ui/`:**
- Purpose: All UI components, organized by type
- Contains: Layout components (sidebar, footer), feature components (sections, cards), utility components (links, pills)
- Key structure: `components/` (feature-specific), `layout/` (persistent page structure)

**`app/ui/components/cards/`:**
- Purpose: Reusable card display components for list items
- Contains: ProjectCard, ExperienceCard, EducationCard, CertificationCard, SocialMediaCard
- Pattern: Each card type has `index.tsx` (component) + `.types.ts` (props interface)
- Usage: Map over data arrays (experience, projects, etc.) and render one card per item

**`app/ui/components/sections/`:**
- Purpose: Container components for each portfolio section
- Contains: AboutSection, ExperienceSection, ProjectsSection, EducationSection, CertificationsSection
- Pattern: Import data array, map over items with card component, optional footer link
- Usage: Composed in `app/page.tsx` as main content

**`app/ui/layout/`:**
- Purpose: Persistent page frame components (always visible)
- Contains: Sidebar (hero, nav, social), Footer, NavLink
- Key file: `app/ui/layout/sidebar/index.tsx` (contains IntersectionObserver for scroll tracking)

**`app/globals.css`:**
- Purpose: Global styles, CSS custom properties, responsive layout
- Contains: --accent, --accent-muted color variables; Tailwind directives; layout utilities
- Usage: All components access CSS custom properties via inline classes

**`public/`:**
- Purpose: Static assets served as-is (images, fonts, manifests)
- Contains: SVG logos (github.svg, kaggle.svg), OG image, favicon
- Served at: `/` root (e.g., `/og-image.png` maps to `public/og-image.png`)

## Key File Locations

**Entry Points:**
- `app/page.tsx`: Home page route (main portfolio view)
- `app/layout.tsx`: Root layout (metadata, fonts, Analytics)
- `app/contact/page.tsx`: Contact page (stub)
- `app/archive/page.tsx`: Project archive page

**Configuration:**
- `tsconfig.json`: Path alias `@/*` maps to `./*` (root)
- `next.config.ts`: Next.js runtime settings
- `tailwind.config.js`: Tailwind CSS classes and theming (implicit)
- `eslint.config.mjs`: Linting rules
- `postcss.config.mjs`: CSS processing (Tailwind)

**Core Logic:**
- `app/ui/layout/sidebar/index.tsx`: Scroll tracking (IntersectionObserver), active nav link highlighting
- `app/ui/components/sections/*/index.tsx`: Data mapping, section rendering
- `app/ui/components/cards/*/index.tsx`: Item display, Tailwind styling

**Testing:**
- No test files detected (portfolio site, no test infrastructure)

## Naming Conventions

**Files:**
- Page files: `page.tsx` (Next.js App Router convention)
- Component files: `index.tsx` (directory-based naming)
- Type definition files: `[component-name].types.ts` (co-located with component)
- Data files: `[entity].ts` (experience.ts, projects.ts, etc.)
- Barrel exports: `index.ts` (re-exports from directory)

**Directories:**
- Feature directories: singular or plural noun matching content (e.g., `cards/`, `sections/`, `components/`)
- Card/section subdirectories: lowercase singular (e.g., `project/`, `experience/`, `about/`)
- Layout directory: `layout/` (contains header, footer, nav components)

**Components:**
- Functional components (FC pattern): `const ComponentName: FC<PropsInterface> = ({ ...props }) => JSX`
- Component names: PascalCase (ProjectCard, XpCard, SocialMediaCard)
- Props interfaces: `[ComponentName]Props` (projectProps, xpProps, etc.)

**Variables & Functions:**
- Variables: camelCase (navlinkList, reachMeList, active, setActive)
- Functions: camelCase (map, filter callbacks)
- Constants: UPPER_SNAKE_CASE (none currently, but pattern would apply)

**CSS & Styling:**
- CSS custom properties: lowercase kebab-case (--accent, --accent-muted)
- Tailwind classes: inline in className attributes (no CSS modules)
- Responsive prefixes: lg: (e.g., lg:flex, lg:w-[48%])

## Where to Add New Code

**New Feature (e.g., new portfolio section like "Blog Posts"):**
1. Create data file: `app/data/blog.ts` (export array of blog items with type)
2. Create section component: `app/ui/components/sections/blog/index.tsx` (import data, map with card)
3. Create card component: `app/ui/components/cards/blog/index.tsx` + `blog.types.ts` (display single item)
4. Add barrel exports: Update `app/ui/components/sections/index.ts` and `app/ui/components/cards/index.ts`
5. Compose in page: Import section in `app/page.tsx`, add to main JSX

**New Route (e.g., `/tools` page):**
1. Create directory: `app/tools/`
2. Create file: `app/tools/page.tsx` (default export component)
3. Structure: Can import UI components, data, layout components as needed
4. If reusing layout (sidebar + footer), wrap JSX similar to home page

**New Component (reusable utility):**
- If UI primitive (button, badge, link): `app/ui/components/[component-name]/index.tsx` + `.types.ts`
- If layout element: `app/ui/layout/[component-name]/index.tsx` + `.types.ts`
- Add to appropriate barrel export (`app/ui/components/index.ts` or `app/ui/layout/index.ts`)

**New Data (add items to existing portfolio section):**
- Edit relevant data file: `app/data/experience.ts`, `app/data/projects.ts`, etc.
- Follow existing array structure (TypeScript will enforce type safety)
- No other files need to change (sections map over data automatically)

**Utilities & Helpers:**
- Place in: `app/lib/` (currently empty; reserved for utility functions)
- Example: `app/lib/formatting.ts` (export utility functions)
- Import as: `import { utilityFunction } from "@/app/lib/formatting"`

**Styles & Themes:**
- Global styles: `app/globals.css`
- CSS custom properties: Add to `:root` or element-specific rules in `app/globals.css`
- Component-level styling: Tailwind utility classes inline in className
- No CSS modules or styled-components (per project convention)

## Special Directories

**`.next/`:**
- Purpose: Next.js build output (generated)
- Generated: Yes (automatically by `npm run build`)
- Committed: No (in .gitignore)

**`node_modules/`:**
- Purpose: npm package dependencies
- Generated: Yes (by `npm install`)
- Committed: No (in .gitignore)

**`.planning/codebase/`:**
- Purpose: Codebase analysis documents (generated by GSD tools)
- Generated: Yes (by gsd-map-codebase agent)
- Committed: Yes (checked into git for reference)

**`public/`:**
- Purpose: Static assets served at root `/`
- Generated: No (user-created assets)
- Committed: Yes (images, logos, OG images)

---

*Structure analysis: 2026-06-04*
