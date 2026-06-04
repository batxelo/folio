# Coding Conventions

**Analysis Date:** 2026-06-04

## Naming Patterns

**Files:**
- Components: PascalCase with `.tsx` extension (e.g., `Skill.tsx`, `ProjectCard.tsx`)
- Data files: camelCase with `.ts` extension (e.g., `projects.ts`, `experience.ts`)
- Type definition files: `[component].types.ts` (e.g., `skill.types.ts`, `sidebar.types.ts`)
- Directory index exports: `index.tsx` or `index.ts`
- Barrel export files: `index.ts` at each directory level

**Functions:**
- Component names: PascalCase (e.g., `ProjectCard`, `ExperienceSection`, `Sidebar`)
- Hook usage: Standard React patterns with camelCase for custom hooks
- Utility functions: camelCase (inferred from data manipulation patterns)

**Variables:**
- Local component state: camelCase (e.g., `active`, `navlinkList`, `reachMeList`)
- Constants: camelCase for URLs and configuration (e.g., `githubPath`, `kagglePath`, `employer1`)
- Type instances: camelCase (e.g., `navlinkProps`, `socialMediaProps`)

**Types:**
- Interface names: camelCase with `Props` suffix (e.g., `skillProps`, `navlinkProps`, `projectProps`, `xpProps`)
- All types defined in separate `*.types.ts` files, never inline
- Interfaces used exclusively for component props and data structures

## Code Style

**Formatting:**
- ESLint with Next.js recommended configuration (`eslint-config-next`)
- No separate Prettier configuration—relies on ESLint defaults
- No explicit formatting rules enforced beyond ESLint

**Linting:**
- Tool: ESLint 9.x with FlatConfig
- Configuration: `eslint.config.mjs` extends `next/core-web-vitals` and `next/typescript`
- Run via: `npm run lint`
- Focuses on Next.js best practices and TypeScript type safety

## Import Organization

**Order:**
1. React and React DOM imports (e.g., `import React, { FC } from 'react'`)
2. Next.js imports (e.g., `import Link from "next/link"`, `import Image from "next/image"`)
3. Internal absolute imports using `@/` alias (e.g., `import { Skill } from '@/app/ui'`)
4. Relative imports (minimal use)

**Path Aliases:**
- `@/*` resolves to repository root (`./`)
- Used throughout for all internal imports: `@/app/ui`, `@/app/data`, `@/public`
- All components and utilities imported via absolute alias paths

**Example:** See `app/layout.tsx` (lines 1-4) and `app/page.tsx` (line 1) for standard import order.

## Component Structure

**Functional Components:**
- All components are functional components using `FC<PropsType>` pattern from React
- Example (from `app/ui/components/skill/index.tsx`):
  ```typescript
  const Skill: FC<skillProps> = ({ title }) => {
    return (
      <p className='text-(--accent) border-b border-(--accent)'>{title}</p>
    )
  }
  ```

**Props Pattern:**
- Props always defined in separate `*.types.ts` file using TypeScript interfaces
- Props interface follows naming: `[ComponentName]Props` in camelCase
- All component files use destructuring in function signature
- Example (from `app/ui/layout/navlink/navlink.types.ts`):
  ```typescript
  export interface navlinkProps {
    path: string,
    title: string,
    activePath?: string,
    setActive?: (value: string) => void
  }
  ```

**Component Location Pattern:**
- Component implementation: `ComponentName/index.tsx`
- Type definitions: `ComponentName/[componentname].types.ts`
- Barrel exports: Parent directory `index.ts` re-exports all children

## Styling

**Framework:** Tailwind CSS v4 (PostCSS integration)

**Approach:**
- Utility classes exclusively—no CSS modules or styled-components
- All styling via `className` attribute with Tailwind utilities
- Custom CSS variables via Tailwind (e.g., `text-(--accent)`, `bg-(--accent-muted)`)
- Example (from `app/ui/layout/sidebar/index.tsx` line 71):
  ```tsx
  <header className='lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:flex-col lg:py-24 lg:w-[48%] lg:justify-between'>
  ```

**Global Styles:**
- Global CSS in `app/globals.css` imported in root layout

## Export Pattern

**Barrel Exports:**
- Each directory level exports via `index.ts` or `index.tsx`
- Parent directories re-export all children
- Example hierarchy:
  - `app/ui/index.ts` → `export * from './layout'` and `export * from './components'`
  - `app/ui/components/index.ts` → `export * from './cards/'`, `export { default as PLink }`, `export * from './sections'`
  - `app/ui/layout/index.ts` → `export { default as Sidebar }`, `export { default as Footer }`, etc.

**Default Exports:**
- Components export as default: `export default ComponentName`
- Data modules export as default: `export default DataArray`
- Barrel files use named exports (`export *` or `export { default as Name }`)

## Data Management

**Static Data:**
- All portfolio content stored in `app/data/` as TypeScript arrays
- Each data type has dedicated file: `projects.ts`, `experience.ts`, `education.ts`, `certifications.ts`
- Data arrays typed using component prop interfaces
- All data exported from `app/data/index.ts` barrel file

**State Management:**
- React hooks (`useState`, `useEffect`) for local component state
- IntersectionObserver for scroll tracking (see `app/ui/layout/sidebar/index.tsx` lines 17-41)
- No global state management library (Redux, Zustand, etc.)
- Data passed as props through component hierarchy

## Comments and Documentation

**When to Comment:**
- Minimal comments in code; self-documenting code preferred
- Comments used for non-obvious behavior (e.g., "triggers near middle" in IntersectionObserver margin)
- Configuration objects may include inline comments for clarity

**JSDoc/TSDoc:**
- Not used across codebase
- Type definitions via TypeScript interfaces provide documentation

**Commented Code:**
- Disabled features are commented out with reason implied by context
- Example: `CertificationsSection` and `EducationSection` commented in `app/page.tsx` (lines 14, 16)

## Error Handling

**Approach:**
- Minimal explicit error handling in visible codebase
- 404 page provided (`app/not-found.tsx`) for missing routes
- No try-catch blocks observed in sampled files
- Relies on Next.js built-in error boundaries and server-side error handling

## Metadata and SEO

**Pattern:** Next.js Metadata API
- Root metadata in `app/layout.tsx` with title, description, OpenGraph, Twitter
- Page-specific metadata in individual route files (e.g., `app/not-found.tsx`)
- Type: `Metadata` from `next`

**Example (from `app/layout.tsx` lines 16-36):**
```typescript
export const metadata: Metadata = {
  title: {
    default: "Marcelo Bastos | Portfolio",
    template: "%s - Marcelo Bastos"
  },
  description: "Portfolio of Marcelo Bastos, Developer and Data Scientist, based in Angola.",
  openGraph: { ... },
  twitter: { ... }
};
```

## File Organization Patterns

**Component File Structure:**
```
ComponentName/
├── index.tsx           # Component implementation
└── [componentname].types.ts  # TypeScript interfaces
```

**Section/Layout File Structure:**
```
sections/
├── about/
│   └── index.tsx
├── experience/
│   └── index.tsx
└── index.ts            # Barrel export
```

**Data File Structure:**
```
data/
├── projects.ts
├── experience.ts
├── certifications.ts
├── education.ts
└── index.ts           # Re-exports all
```

## Type Safety

**TypeScript Configuration:**
- Target: ES2017
- Strict mode: enabled
- JSX: preserve (Next.js handles via RSC)
- moduleResolution: bundler

**Import Type Usage:**
- `import type` used for type-only imports (per `app/layout.tsx` line 1)
- Component props always typed via imported interfaces

---

*Convention analysis: 2026-06-04*
