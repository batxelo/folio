# Phase 2: Skills - Context

**Gathered:** 2026-06-04
**Status:** Ready for planning

<domain>
## Phase Boundary

Create `app/data/skills.ts` with skills grouped by category (derived from existing project/experience tech stack), build a `SkillCategory` component, and assemble a `SkillsSection` that renders all categories using the existing `Skill` pill component. Wire `SkillsSection` into the home page between `ExperienceSection` and `ProjectsSection`.

</domain>

<decisions>
## Implementation Decisions

### Section Placement
- **D-01:** SkillsSection appears **after ExperienceSection, before ProjectsSection**.
  - Updated page order: About → Experience → **Skills** → Projects → Education → Footer

### Sidebar Navigation
- **D-02:** Do **not** add a Skills nav link. Sidebar stays as-is: About, Experience, Projects only.

### Data Structure
- **D-03:** `app/data/skills.ts` exports an array of category objects: `skillCategoryProps[]`
  - Shape: `{ category: string, skills: skillProps[] }`
  - `skillProps` stays unchanged (`{ title: string }`); `skillCategoryProps` is added to `app/ui/components/skill/skill.types.ts`.

### Component Structure
- **D-04:** Dedicated `SkillCategory` component at `app/ui/components/skillcategory/` (its own directory, consistent with Skill, PLink, TechPill peers).
  - Props: `skillCategoryProps` (category name + skills array)
  - Barrel export: add to `app/ui/components/index.ts`

### Visual Layout
- **D-05:** Visual layout at Claude's discretion — follow existing patterns for consistency. The Skill pill component renders with `text-(--accent)` and `border-(--accent)` — category grouping should respect the accent color system.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Existing skill component (reuse, do not change)
- `app/ui/components/skill/index.tsx` — Skill pill: `<p className='text-(--accent) border-b border-(--accent)'>{title}</p>`
- `app/ui/components/skill/skill.types.ts` — `skillProps: { title: string }` — add `skillCategoryProps` here

### Integration point
- `app/page.tsx` — insert `<SkillsSection />` between `<ExperienceSection />` and `<ProjectsSection />`

### Do not modify
- `app/ui/layout/sidebar/index.tsx` — sidebar nav stays as-is (About, Experience, Projects only)

### Barrel exports to update
- `app/data/index.ts` — add `skills` export
- `app/ui/components/sections/index.ts` — add `SkillsSection` export
- `app/ui/components/index.ts` — add `SkillCategory` export

### Reference patterns to follow
- `app/ui/components/sections/experience/index.tsx` — canonical section pattern (Skills goes right after this)
- `app/ui/components/sections/projects/index.tsx` — second section pattern
- `app/ui/components/cards/experience/index.tsx` — FC<Props> card pattern

### Planning inputs
- `.planning/ROADMAP.md` §Phase 2 — goal and success criteria
- `.planning/REQUIREMENTS.md` — SKILLS-01, SKILLS-02

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `Skill` component (`app/ui/components/skill/index.tsx`): already renders a skill pill with accent styling — import and map directly in `SkillCategory`
- `skillProps` type (`app/ui/components/skill/skill.types.ts`): already defined — skills array entries use this shape
- `app/data/` barrel (`app/data/index.ts`): re-exports all data — add skills here

### Established Patterns
- Section wrapper: `<section id="[slug]" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">`
- Card/component FC: `const X: FC<XProps> = ({ ...fields }) => JSX` — no `"use client"` needed (no interactivity)
- Barrel exports: every new component directory needs an `index.ts` re-export in its parent's barrel

### Integration Points
- `app/page.tsx`: `<SkillsSection />` must be inserted between `<ExperienceSection />` and `<ProjectsSection />`
- `app/ui/layout/sidebar/index.tsx` IntersectionObserver: auto-detects `section[id]` — Skills section will be tracked with no extra changes

</code_context>

<specifics>
## Specific Ideas

No specific visual references — user deferred layout to Claude's discretion. Follow the accent color system and visual density of existing sections.

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 2-Skills*
*Context gathered: 2026-06-04*
