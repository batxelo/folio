# Technology Stack

**Analysis Date:** 2026-06-04

## Languages

**Primary:**
- TypeScript 5.x - Used across the entire codebase (`app/`, components, data files)
- JavaScript (ES2017+) - TypeScript compiles to this target

**Secondary:**
- CSS (via Tailwind and Geist fonts) - Styling and typography

## Runtime

**Environment:**
- Node.js (version specified in `.nvmrc` if present; uses LTS)

**Package Manager:**
- npm (v10+)
- Lockfile: `package-lock.json` present

## Frameworks

**Core:**
- Next.js 15.5.15 - React framework with App Router, server-side rendering, static generation
- React 19.1.0 - UI library for component rendering
- React DOM 19.1.0 - React rendering for web

**Styling:**
- Tailwind CSS 4.x - Utility-first CSS framework via `@tailwindcss/postcss` plugin
- Next.js Google Fonts - Geist Sans and Geist Mono loaded in `app/layout.tsx`

**Build/Dev:**
- Turbopack - Used in dev server (`npm run dev --turbopack`)
- TypeScript 5.x - Language compiler with strict mode
- ESLint 9.x - Code linting via `eslint.config.mjs`
- PostCSS 4.x - CSS processing with Tailwind plugin

## Key Dependencies

**Critical:**
- `@vercel/analytics` 2.0.1 - Web analytics integration (imported in `app/layout.tsx`)
- `next` 15.5.15 - Core Next.js framework with App Router support
- `react` 19.1.0 - Latest React with new JSX transform
- `react-dom` 19.1.0 - React DOM rendering

**Infrastructure/Dev:**
- `@eslint/eslintrc` 3.x - ESLint configuration compatibility layer
- `@tailwindcss/postcss` 4.x - Tailwind CSS v4 PostCSS plugin
- `@types/node` 20.x - Node.js type definitions
- `@types/react` 19.x - React type definitions
- `@types/react-dom` 19.x - React DOM type definitions
- `eslint-config-next` 15.4.4 - Next.js ESLint configuration rules
- `tailwindcss` 4.x - Tailwind CSS engine

## Configuration

**Environment:**
- Configured via `process.env` variables (e.g., `process.env.NAME` in `app/archive/page.tsx`)
- `.env` file present (empty or minimal)

**TypeScript:**
- `tsconfig.json` with strict mode enabled
- Target: ES2017
- Module resolution: bundler (Turbopack-optimized)
- Path alias: `@/*` maps to project root

**Build:**
- `next.config.ts` - Empty configuration (uses Next.js defaults)
- `postcss.config.mjs` - Tailwind CSS plugin integration
- `eslint.config.mjs` - Extends `next/core-web-vitals` and `next/typescript` rules

## Platform Requirements

**Development:**
- Node.js 18+ (LTS recommended)
- npm 9+
- macOS, Linux, or Windows with Unix-like shell

**Production:**
- Deployment target: Vercel (based on `@vercel/analytics` and common Next.js patterns)
- Node.js 18+ runtime

---

*Stack analysis: 2026-06-04*
