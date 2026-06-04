# Phase 1: Education - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-06-04
**Phase:** 1-Education
**Areas discussed:** Card layout, Section position, Sidebar nav

---

## Card Layout

| Option | Description | Selected |
|--------|-------------|----------|
| Year-on-side (like XpCard) | Vertical year text in a side column, degree + institution in main content area | |
| Compact inline row | Degree bold on top, institution + year on the same line below | |
| You decide | Claude picks the layout that best fits existing visual patterns | ✓ |

**User's choice:** You decide
**Notes:** Claude to use compact inline layout — degree title bold, institution + year as supporting detail. Year-on-side column is overkill for a single year value.

---

## Section Position

| Option | Description | Selected |
|--------|-------------|----------|
| After Projects (current position) | About → Experience → Projects → Education → Footer — already set up this way | ✓ |
| After Experience, before Projects | Career narrative flows together (education + work history) | |
| You decide | Claude picks based on standard portfolio conventions | |

**User's choice:** After Projects (current position)
**Notes:** Uncomment the existing commented-out `<EducationSection />` in `app/page.tsx` — no reordering needed.

---

## Sidebar Nav

| Option | Description | Selected |
|--------|-------------|----------|
| Yes, uncomment it | Adds 'Education' to sidebar nav — visitors can click to jump, active link highlights on scroll | |
| No, leave it out | Keep nav focused on About, Experience, and Projects only | ✓ |

**User's choice:** No, leave it out
**Notes:** Sidebar `navlinkList` stays unchanged. The `#education` nav link remains commented out in `sidebar.tsx`.

---

## Claude's Discretion

- **Card layout**: User deferred to Claude. Compact layout chosen: degree title bold, institution + conclusionYear as supporting detail on the second line.

## Deferred Ideas

None — discussion stayed within phase scope.
