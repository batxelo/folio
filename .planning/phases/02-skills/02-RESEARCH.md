# Phase 2: Skills - Research

**Researched:** 2026-06-04
**Domain:** Static React component composition — Next.js 15 App Router, TypeScript, Tailwind CSS v4
**Confidence:** HIGH

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

- **D-01:** SkillsSection appears **after ExperienceSection, before ProjectsSection**.
  - Updated page order: About → Experience → **Skills** → Projects → Education → Footer
- **D-02:** Do **not** add a Skills nav link. Sidebar stays as-is: About, Experience, Projects only.
- **D-03:** `app/data/skills.ts` exports an array of category objects: `skillCategoryProps[]`
  - Shape: `{ category: string, skills: skillProps[] }`
  - `skillProps` stays unchanged (`{ title: string }`); `skillCategoryProps` is added to `app/ui/components/skill/skill.types.ts`.
- **D-04:** Dedicated `SkillCategory` component at `app/ui/components/skillcategory/` (its own directory, consistent with Skill, PLink, TechPill peers).
  - Props: `skillCategoryProps` (category name + skills array)
  - Barrel export: add to `app/ui/components/index.ts`
- **D-05:** Visual layout at Claude's discretion — follow existing patterns for consistency. The Skill pill component renders with `text-(--accent)` and `border-(--accent)` — category grouping should respect the accent color system.

### Claude's Discretion

- **Visual layout:** Follow existing patterns. The UI-SPEC fully specifies the layout (see `02-UI-SPEC.md`).
- **Skills content:** Skill entries in `skills.ts` derived from existing project/experience tech stack data.

### Deferred Ideas (OUT OF SCOPE)

None — discussion stayed within phase scope.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| SKILLS-01 | Home page displays a Skills section with skills grouped by category as pills | SkillsSection + SkillCategory components wire directly into `app/page.tsx`; existing Skill pill component reused unchanged |
| SKILLS-02 | Skills data is defined in `app/data/skills.ts` with sensible defaults derived from the existing project/experience stack | Derived from `app/data/projects.ts` (Next.js, TypeScript, SwiftUI) and `app/data/experience.ts` (Python, PHP, SwiftUI) |
</phase_requirements>

---

## Summary

This phase is a pure in-codebase composition task. It adds one data file, one new component (`SkillCategory`), one new section component (`SkillsSection`), and updates barrel exports and the home page. There are no new dependencies — not a single package to install. Everything needed already exists in the codebase: the `Skill` pill component, the `skillProps` type, the section wrapper pattern, and the barrel export chain.

All implementation decisions are locked (D-01 through D-04) and the visual contract is fully specified in `02-UI-SPEC.md`. The planner's sole job is to sequence these five touch points in the correct dependency order: types first, then data, then components, then wiring.

The IntersectionObserver in `Sidebar` auto-discovers all `section[id]` elements — adding `id="skills"` to the section wrapper automatically integrates with scroll tracking at no extra cost, which is consistent with the no-sidebar-change decision (D-02).

**Primary recommendation:** Implement in dependency order — types → data → SkillCategory component → SkillsSection component → barrel updates → page wiring. Each step is a standalone file with no circular concerns.

---

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Skills data definition | Data layer (`app/data/`) | — | Static TypeScript array; same pattern as experience, projects, education |
| Skill pill rendering | UI Components (`app/ui/components/skill/`) | — | Already exists; reuse unchanged |
| Category grouping display | UI Components (`app/ui/components/skillcategory/`) | — | New component; peer of Skill, TechPill, PLink |
| Section assembly | UI Components (`app/ui/components/sections/`) | — | New SkillsSection; peer of ExperienceSection, ProjectsSection, EducationSection |
| Page composition | App Router page (`app/page.tsx`) | — | Insert SkillsSection between ExperienceSection and ProjectsSection |
| Scroll tracking | Browser / Client (Sidebar IntersectionObserver) | — | Zero changes needed — auto-discovers `section[id]` elements |
| Type definitions | Co-located types (`skill.types.ts`) | — | Add `skillCategoryProps` alongside existing `skillProps` |

---

## Standard Stack

### Core

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| React | 19.1.0 | Component model | Already in project |
| TypeScript | 5.x | Type safety | Already in project |
| Next.js | 15.5.15 | App Router SSR | Already in project |
| Tailwind CSS | 4.x | Utility styling | Already in project, CLAUDE.md constraint |

No new packages. This phase installs nothing.

[VERIFIED: codebase `package.json`]

### Alternatives Considered

None applicable — locked stack, no new dependencies.

---

## Package Legitimacy Audit

**No external packages are installed in this phase.**

This phase is 100% in-codebase: new TypeScript files, updated barrel exports, and a page composition change. No `npm install` commands will be issued.

---

## Architecture Patterns

### System Architecture Diagram

```
app/data/skills.ts
  └── exports skillCategoryProps[]
        └── imported by SkillsSection
              └── maps over categories
                    └── renders SkillCategory (new)
                          ├── renders category label <p>
                          └── maps over skills → renders Skill (existing, unchanged)

app/page.tsx
  └── <ExperienceSection />
  └── <SkillsSection />   ← inserted here (D-01)
  └── <ProjectsSection />
```

### Recommended Project Structure

No new directories at the app level. One new component directory:

```
app/
  data/
    skills.ts              # new — skillCategoryProps[] default export
    index.ts               # updated — add Skills export
  ui/
    components/
      skill/
        skill.types.ts     # updated — add skillCategoryProps interface
        index.tsx          # unchanged — Skill pill component
      skillcategory/       # new directory
        index.tsx          # new — SkillCategory FC<skillCategoryProps>
        skillcategory.types.ts   # not needed (type lives in skill.types.ts per D-03)
      sections/
        skills/            # new directory
          index.tsx        # new — SkillsSection
        index.ts           # updated — add SkillsSection export
      index.ts             # updated — add SkillCategory export (via sections barrel already exports SkillsSection)
```

**Note on type file placement:** D-03 places `skillCategoryProps` in `app/ui/components/skill/skill.types.ts` alongside `skillProps`. The `skillcategory/` component directory does NOT need its own `.types.ts` file — it imports from the shared `skill.types.ts`.

### Pattern 1: Section Component (Canonical)

All sections follow identical structure. SkillsSection matches exactly.

```typescript
// Source: app/ui/components/sections/education/index.tsx (verified in codebase)
import React from 'react'

const SkillsSection = () => {
    return (
        <section id="skills" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
            <ul className="list-style-none flex flex-col gap-6">
                {Skills.map((item) => (
                    <SkillCategory
                        key={item.category}
                        category={item.category}
                        skills={item.skills}
                    />
                ))}
            </ul>
        </section>
    )
}

export default SkillsSection
```

[VERIFIED: codebase `app/ui/components/sections/education/index.tsx`, `app/ui/components/sections/experience/index.tsx`]

### Pattern 2: FC<Props> Component (Canonical)

```typescript
// Source: app/ui/components/cards/experience/index.tsx (verified in codebase)
import { FC } from 'react'
import { skillCategoryProps } from '@/app/ui/components/skill/skill.types'
import Skill from '@/app/ui/components/skill'

const SkillCategory: FC<skillCategoryProps> = ({ category, skills }) => {
    return (
        <li className="flex flex-col gap-2">
            <p className="text-xs font-medium uppercase tracking-widest text-foreground/50">
                {category}
            </p>
            <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                    <Skill key={skill.title} title={skill.title} />
                ))}
            </div>
        </li>
    )
}

export default SkillCategory
```

[VERIFIED: codebase component patterns + UI-SPEC `02-UI-SPEC.md`]

### Pattern 3: Barrel Export (Canonical)

```typescript
// Source: app/ui/components/sections/index.ts (verified in codebase)
// Add to existing file:
export { default as SkillsSection } from "./skills"

// Source: app/ui/components/index.ts (verified in codebase)
// Existing: export * from './sections' already re-exports SkillsSection automatically
// SkillCategory needs explicit export since it is NOT under sections/:
export { default as SkillCategory } from './skillcategory'
```

[VERIFIED: codebase barrel files]

### Pattern 4: Data File (Canonical)

```typescript
// Source: app/data/experience.ts, app/data/education.ts (verified in codebase)
import { skillCategoryProps } from '../ui/components/skill/skill.types'

const Skills: skillCategoryProps[] = [
    {
        category: "Languages",
        skills: [
            { title: "TypeScript" },
            { title: "Python" },
            { title: "PHP" },
        ]
    },
    // ... additional categories
]

export default Skills
```

[VERIFIED: codebase data file patterns]

### Skills Content — Derived from Existing Stack

[VERIFIED: codebase `app/data/projects.ts` and `app/data/experience.ts`]

From `projects.ts`: Next.js, TypeScript, SwiftUI
From `experience.ts`: Python, PHP, SwiftUI

Suggested categories matching SKILLS-02 ("sensible defaults derived from existing project/experience stack"):

| Category | Skills (derived) |
|----------|-----------------|
| Languages | TypeScript, Python, PHP |
| Frameworks & Libraries | Next.js, SwiftUI |

The executor may expand with additional skills they know reflect Marcelo's actual stack — SKILLS-02 says "sensible defaults" and "reflects the tech stack visible across projects and experience," giving latitude to be comprehensive.

### Anti-Patterns to Avoid

- **Adding `"use client"` to SkillsSection or SkillCategory:** These are fully static server components — no hooks, no event handlers. Adding `"use client"` unnecessarily increases bundle size.
- **Storing category strings in ALL CAPS in `skills.ts`:** The `uppercase` Tailwind class handles visual transformation. Data should be title case (`"Languages"`) per the UI-SPEC copywriting contract.
- **Adding a `skillcategory.types.ts` file:** Per D-03, `skillCategoryProps` lives in `skill.types.ts`. Creating a separate types file in `skillcategory/` would violate the decision and create an import split.
- **Importing Skill directly from relative path in SkillsSection:** Use `@/app/ui` barrel import to stay consistent with how other sections import cards.
- **Forgetting `key` prop on Skill within SkillCategory:** `skill.title` is the natural key (titles are unique within a category).

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Skill pill | Custom pill component | Existing `Skill` component | Already exists, accent-styled, zero risk |
| Flex-wrap pill row | Custom CSS | `flex flex-wrap gap-3` | Tailwind utility handles all viewports |
| Section scroll tracking | Custom scroll event listener | Existing Sidebar `IntersectionObserver` | Auto-detects any `section[id]` — free integration |
| Type definition file | New `skillcategory.types.ts` | `skill.types.ts` (extend existing) | D-03 locked — types co-located with the Skill component |

**Key insight:** Every building block for this phase already exists. The only new work is assembling known patterns.

---

## Runtime State Inventory

Step 2.5: SKIPPED — this is a greenfield addition (new files, new component), not a rename or refactor. No runtime state is affected.

---

## Common Pitfalls

### Pitfall 1: Page Import Path Mismatch

**What goes wrong:** `app/page.tsx` currently imports sections from `"./ui"` (local relative), not from `"@/app/ui"`. Adding `SkillsSection` using the wrong import path causes a module resolution error.

**Why it happens:** `app/page.tsx` line 2 uses `import { ..., SkillsSection } from "./ui"` — this resolves to `app/ui/index.ts` which re-exports everything. As long as `SkillsSection` is added to the `app/ui/components/sections/index.ts` barrel and that barrel is re-exported upward, the existing import in `page.tsx` will pick it up without changes to the import line.

**How to avoid:** Trace the barrel chain before adding any import line to `page.tsx`. The chain is: `app/ui/index.ts` → `export * from './components'` → `app/ui/components/index.ts` → `export * from './sections'` → `app/ui/components/sections/index.ts` → add `SkillsSection` here.

**Warning signs:** TypeScript "Module X has no exported member 'SkillsSection'" at build time.

[VERIFIED: codebase `app/page.tsx`, `app/ui/index.ts`, `app/ui/components/index.ts`, `app/ui/components/sections/index.ts`]

### Pitfall 2: Missing `id="skills"` on Section Wrapper

**What goes wrong:** The Sidebar's `IntersectionObserver` targets `document.querySelectorAll("section[id]")`. If the wrapper element is anything other than a `<section>` with an `id`, the Skills section is invisible to scroll tracking.

**Why it happens:** Forgetting to match the exact pattern from all other sections.

**How to avoid:** Section wrapper must be `<section id="skills" className="...">`. This is already specified in UI-SPEC. The sidebar requires no code changes — the observer auto-detects it.

[VERIFIED: codebase `app/ui/layout/sidebar/index.tsx` lines 18-34]

### Pitfall 3: `app/data/index.ts` Barrel Not Updated

**What goes wrong:** `SkillsSection` imports from `@/app/data` (or directly from `@/app/data/skills`). If the data barrel is not updated, explicit path imports work but diverge from the project pattern of importing from the barrel.

**How to avoid:** Always add new data files to `app/data/index.ts`. The planner should make this an explicit task.

[VERIFIED: codebase `app/data/index.ts` — currently exports Experiences, Certifications, Education, Projects]

### Pitfall 4: Duplicate Type Definition

**What goes wrong:** An executor creates `app/ui/components/skillcategory/skillcategory.types.ts` AND adds `skillCategoryProps` to `skill.types.ts`, resulting in two incompatible type definitions.

**How to avoid:** The plan must be explicit: `skillCategoryProps` is added ONLY to `app/ui/components/skill/skill.types.ts`. No `.types.ts` file is created under `skillcategory/`.

[VERIFIED: CONTEXT.md D-03, D-04]

---

## Code Examples

### Existing Skill Component (do not modify)

```typescript
// Source: app/ui/components/skill/index.tsx (verified in codebase)
import React, { FC } from 'react'
import { skillProps } from './skill.types'

const Skill: FC<skillProps> = ({ title }) => {
    return (
        <p className='text-(--accent) border-b border-(--accent)'>{title}</p>
    )
}

export default Skill
```

### Type Extension Target

```typescript
// Source: app/ui/components/skill/skill.types.ts (verified in codebase — current content)
export interface skillProps {
    title: string
}

// Add below (do not replace existing):
export interface skillCategoryProps {
    category: string   // Title case: "Languages", "Frameworks & Libraries", "Tools"
    skills: skillProps[]
}
```

### Current page.tsx (the integration point)

```typescript
// Source: app/page.tsx (verified in codebase)
import { AboutSection, Footer, Sidebar, } from "@/app/ui";
import { EducationSection, CertificationsSection, ProjectsSection, ExperienceSection } from "./ui";

export default function Home() {
  return (
    <div className="lg:flex lg:justify-between lg:gap-4">
      <Sidebar />
      <main className="pt-24 lg:w-[52%] lg:py-24">
        <AboutSection />
        <ExperienceSection />
        {/* CertificationsSection omitted */}
        <ProjectsSection />   {/* SkillsSection goes BEFORE this */}
        <EducationSection />
        <Footer />
      </main>
    </div>
  );
}
```

---

## State of the Art

No framework evolution concerns for this phase. All patterns used (FC<Props>, Tailwind utility classes, barrel exports, server components) are current Next.js 15 / React 19 patterns.

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `React.FC` import from `'react'` | `FC` import from `'react'` | React 18+ | Existing codebase uses both; prefer `FC` import |
| CSS Modules | Tailwind utilities only | Project constraint | Enforced by CLAUDE.md |

---

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Skills content (specific skill titles) are at executor discretion; derived categories are TypeScript, Python, PHP, Next.js, SwiftUI from project/experience data | Standard Stack, Code Examples | Low — SKILLS-02 explicitly says "sensible defaults derived from existing stack"; executor may expand |

**All architectural claims in this research were verified against the live codebase. Only the specific skills content list is `[ASSUMED]` as executor discretion.**

---

## Open Questions

None — the phase is fully specified. All decisions are locked in CONTEXT.md, all visual contracts are resolved in UI-SPEC.md, and all integration points are confirmed by reading the live codebase.

---

## Environment Availability

Step 2.6: SKIPPED — this phase has no external dependencies. It is entirely in-codebase TypeScript/React/Tailwind work. No CLI tools, databases, services, or runtimes beyond the existing `npm run dev` / `npm run build` are required.

---

## Validation Architecture

### Test Framework

| Property | Value |
|----------|-------|
| Framework | None detected |
| Config file | None (no jest.config.*, vitest.config.*, pytest.ini found) |
| Quick run command | `npm run build` (type-check + build validation) |
| Full suite command | `npm run build && npm run lint` |

No test framework is installed in this project. The validation strategy is: TypeScript compilation errors catch type contract violations; ESLint catches code style violations; `npm run build` is the authoritative gate.

### Phase Requirements → Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| SKILLS-01 | SkillsSection visible on home page with categorized skill pills | Build smoke | `npm run build` | N/A — build-time |
| SKILLS-02 | `app/data/skills.ts` exports typed skills derived from project stack | Type check | `npm run build` | ❌ Wave 0 — new file |

### Sampling Rate

- **Per task commit:** `npm run lint`
- **Per wave merge:** `npm run build`
- **Phase gate:** `npm run build && npm run lint` — both green before `/gsd-verify-work`

### Wave 0 Gaps

- [ ] `app/data/skills.ts` — new file covering SKILLS-02; created in Wave 1 Task 1
- [ ] `app/ui/components/skillcategory/index.tsx` — new file covering SKILLS-01; created in Wave 1 Task 2
- [ ] `app/ui/components/sections/skills/index.tsx` — new file covering SKILLS-01; created in Wave 1 Task 3

*(No test framework setup needed — project uses build-time type checking as its validation layer)*

---

## Security Domain

`security_enforcement: true`, `security_asvs_level: 1`

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | No | No auth in this phase |
| V3 Session Management | No | No sessions |
| V4 Access Control | No | No access-controlled resources |
| V5 Input Validation | No | No user input — fully static server component |
| V6 Cryptography | No | No cryptographic operations |

**Security assessment:** This phase presents zero attack surface. `SkillsSection` and `SkillCategory` are static server-rendered components with no user input, no API calls, no dynamic data fetching, no client-side JavaScript, and no external dependencies. There are no ASVS Level 1 controls applicable.

### Known Threat Patterns

None applicable for a static content composition phase.

---

## Sources

### Primary (HIGH confidence)

All findings verified directly against the live codebase:

- `app/ui/components/skill/index.tsx` — Skill component source (reuse target)
- `app/ui/components/skill/skill.types.ts` — Type extension target
- `app/ui/components/sections/experience/index.tsx` — Canonical section pattern
- `app/ui/components/sections/education/index.tsx` — Second section pattern reference
- `app/ui/components/cards/experience/index.tsx` — Canonical FC<Props> card pattern
- `app/ui/layout/sidebar/index.tsx` — IntersectionObserver auto-discovery behavior
- `app/page.tsx` — Integration point (insertion position)
- `app/data/projects.ts`, `app/data/experience.ts` — Skills content derivation source
- `app/data/index.ts` — Data barrel (update target)
- `app/ui/components/index.ts` — Component barrel (update target)
- `app/ui/components/sections/index.ts` — Sections barrel (update target)
- `app/globals.css` — CSS custom properties (`--accent`, `--foreground`)
- `.planning/phases/02-skills/02-CONTEXT.md` — All locked decisions
- `.planning/phases/02-skills/02-UI-SPEC.md` — Full visual contract

### Secondary (MEDIUM confidence)

- None needed — phase is fully described by existing codebase and CONTEXT.md

---

## Metadata

**Confidence breakdown:**

- Standard Stack: HIGH — no new packages; all existing, verified in codebase
- Architecture: HIGH — locked decisions in CONTEXT.md, verified integration points in live code
- Pitfalls: HIGH — all pitfalls verified by reading the actual files involved
- Skills content: LOW (executor discretion) — A1 in Assumptions Log

**Research date:** 2026-06-04
**Valid until:** Stable — no external dependencies; valid until codebase changes
