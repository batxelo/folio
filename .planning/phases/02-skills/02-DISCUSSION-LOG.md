# Phase 2: Skills - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-06-04
**Phase:** 2-Skills
**Areas discussed:** Section placement & nav, Category data structure, Visual layout

---

## Section Placement & Nav

| Option | Description | Selected |
|--------|-------------|----------|
| After Experience, before Projects | Skills right after work context — visitor sees what you did, then what you know. Natural progression. | ✓ |
| After Projects, before Education | Projects first as highlight reel, then skills as supporting detail. | |
| After Education, before Footer | Skills as last piece before footer — less prominent. | |

**User's choice:** After Experience, before Projects
**Notes:** Updated page order: About → Experience → Skills → Projects → Education → Footer

---

| Option | Description | Selected |
|--------|-------------|----------|
| Yes — add a Skills nav link | Skills is a primary portfolio section that visitors actively seek. Most portfolios nav to it. | |
| No — keep sidebar as-is | Sidebar stays at About, Experience, Projects only — same minimal-nav decision as Education. | ✓ |

**User's choice:** No nav link
**Notes:** Consistent with the Phase 1 decision to keep sidebar minimal (Education also got no nav link).

---

## Category Data Structure

| Option | Description | Selected |
|--------|-------------|----------|
| Category objects | Array of `{ category: string, skills: skillProps[] }` — categories explicit, no runtime grouping needed. skillProps stays unchanged. | ✓ |
| Flat with category field | Array of `{ title: string, category: string }` — skillProps grows a category field, SkillsSection groups at render time. | |

**User's choice:** Category objects
**Notes:** skillProps stays `{ title: string }` unchanged; skillCategoryProps is a new type.

---

| Option | Description | Selected |
|--------|-------------|----------|
| Co-located type in skills.ts | Define skillCategoryProps in skills.ts or a co-located types file — keeps type close to data. | |
| New type file in skill/ component dir | Add skillCategoryProps to app/ui/components/skill/ alongside skillProps — centralizes all skill types. | ✓ |

**User's choice:** New type in skill/ component dir

---

| Option | Description | Selected |
|--------|-------------|----------|
| Add to existing skill.types.ts | One types file for all skill-related shapes — keeps the directory lean. | ✓ |
| New skillcategory.types.ts file | One type per file — stricter separation but adds a file. | |

**User's choice:** Add to existing skill.types.ts
**Notes:** skillCategoryProps joins skillProps in the same file.

---

## Visual Layout

| Option | Description | Selected |
|--------|-------------|----------|
| Category label above, pills below | Category name as small heading, then flex-wrap row of pills underneath. Most readable. | |
| Two-column: label left \| pills right | Category name fixed-width on left, pills flex-wrapped on right. Compact, grid-like. | |
| Let Claude decide | Follow whatever pattern looks most consistent with existing sections. | ✓ |

**User's choice:** Let Claude decide

---

| Option | Description | Selected |
|--------|-------------|----------|
| Inline in SkillsSection | Category grouping simple enough to map inline — no extra component file. | |
| Dedicated SkillCategory component | Separate component for each category block — more reusable but adds a file. | ✓ |

**User's choice:** Dedicated SkillCategory component
**Notes:** Lives at app/ui/components/skillcategory/ — own directory at the components level.

---

| Option | Description | Selected |
|--------|-------------|----------|
| New app/ui/components/skillcategory/ | Own directory at components level — consistent with Skill, PLink, TechPill peers. | ✓ |
| Nested under app/ui/components/skill/ | app/ui/components/skill/skillcategory/ — keeps skill-related components together. | |

**User's choice:** New app/ui/components/skillcategory/

---

## Claude's Discretion

- **Visual layout of categories**: User deferred to Claude. Follow existing accent color system and visual density of surrounding sections.

## Deferred Ideas

None — discussion stayed within phase scope.
