# Phase 1: Education - Context

**Gathered:** 2026-06-04
**Status:** Ready for planning

<domain>
## Phase Boundary

Wire up the existing education data and card component into a fully implemented, visible section on the home page. Everything needed exists as stubs — the work is replacing those stubs with real markup and wiring the section into the page.

</domain>

<decisions>
## Implementation Decisions

### Card Layout
- **D-01:** Layout at Claude's discretion — user deferred to Claude's judgment.
  - Recommended approach: compact inline layout — degree title bold on top line, institution + conclusionYear as supporting detail below. The year-on-side column (XpCard pattern) is appropriate for duration ranges but not a single year.
  - No tech pills, no body text — keep it simple to match the data's compact shape.

### Section Placement
- **D-02:** Education section appears **after ProjectsSection**, before Footer — the current commented-out position in `app/page.tsx` is correct, just uncomment it.
  - Page order: About → Experience → Projects → Education → Footer

### Sidebar Navigation
- **D-03:** Do **not** add an Education nav link to the sidebar. Leave `navlinkList` in `app/ui/layout/sidebar/index.tsx` unchanged — About, Experience, Projects only.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Stubs to implement
- `app/ui/components/cards/education/index.tsx` — Education card stub (renders `<div>Education</div>`)
- `app/ui/components/cards/education/education.types.ts` — `educationProps` interface: `{ title, instituiton, conclusionYear }`
- `app/ui/components/sections/education/index.tsx` — EducationSection stub (renders `<div>EducationSection</div>`)

### Data source
- `app/data/education.ts` — 2 entries, typed as `educationProps[]`

### Integration point
- `app/page.tsx` — line 16: `{/* <EducationSection /> */}` — uncomment to make section visible

### Do not modify
- `app/ui/layout/sidebar/index.tsx` — sidebar nav stays as-is (About, Experience, Projects only)

### Reference patterns to follow
- `app/ui/components/sections/experience/index.tsx` — canonical section pattern: `<section id="x">` + `<ul>` map
- `app/ui/components/sections/projects/index.tsx` — second section pattern example
- `app/ui/components/cards/experience/index.tsx` — card FC pattern reference

### Planning inputs
- `.planning/ROADMAP.md` §Phase 1 — goal and success criteria
- `.planning/REQUIREMENTS.md` — EDU-01, EDU-02

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `educationProps` type (`app/ui/components/cards/education/education.types.ts`): already defines the card props interface — do not change it
- `education` data array (`app/data/education.ts`): 2 entries, already exported — no data changes needed
- `EducationSection` already imported in `app/page.tsx` (line 2) — only needs uncomment, not a new import

### Established Patterns
- Section wrapper: `<section id="[slug]" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">`
- Section body: `<ul className="list-style-none">` mapping over data array with card component
- Card FC: `const X: FC<XProps> = ({ ...fields }) => JSX` — no `"use client"` needed (no interactivity)
- Barrel exports: `app/ui/components/sections/index.ts` and `app/ui/components/cards/index.ts` re-export everything — verify the education entries are already included

### Integration Points
- `app/page.tsx` line 16: uncomment `<EducationSection />` to make section visible on home page
- `app/ui/layout/sidebar/index.tsx` IntersectionObserver: auto-detects any `section[id]` — will track Education with no changes needed

</code_context>

<specifics>
## Specific Ideas

No specific requirements — user deferred card design to Claude's judgment. Follow existing visual patterns (compact, consistent with surrounding sections).

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 1-Education*
*Context gathered: 2026-06-04*
