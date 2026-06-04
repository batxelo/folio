---
phase: 2
slug: skills
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-06-04
---

# Phase 2 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | None (no jest/vitest/pytest detected) |
| **Config file** | none — project uses build-time type checking |
| **Quick run command** | `npm run lint` |
| **Full suite command** | `npm run build && npm run lint` |
| **Estimated runtime** | ~30 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run lint`
- **After every plan wave:** Run `npm run build && npm run lint`
- **Before `/gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** ~30 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 02-01-01 | 01 | 1 | SKILLS-02 | — | N/A (static data, no input) | type check | `npm run build` | ❌ Wave 0 | ⬜ pending |
| 02-01-02 | 01 | 1 | SKILLS-01 | — | N/A (static component) | type check | `npm run build` | ❌ Wave 0 | ⬜ pending |
| 02-01-03 | 01 | 1 | SKILLS-01 | — | N/A (static component) | type check | `npm run build` | ❌ Wave 0 | ⬜ pending |
| 02-01-04 | 01 | 1 | SKILLS-01 | — | N/A (barrel update) | type check | `npm run build` | ✅ | ⬜ pending |
| 02-01-05 | 01 | 1 | SKILLS-01 | — | N/A (page wiring) | build smoke | `npm run build` | ✅ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `app/data/skills.ts` — new file covering SKILLS-02; created in Wave 1 Task 1
- [ ] `app/ui/components/skillcategory/index.tsx` — new file covering SKILLS-01; created in Wave 1 Task 2
- [ ] `app/ui/components/sections/skills/index.tsx` — new file covering SKILLS-01; created in Wave 1 Task 3

*(No test framework setup needed — project uses build-time type checking as its validation layer)*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| SkillsSection visible on scrolling home page | SKILLS-01 | Visual render check | Run `npm run dev`, open `http://localhost:3000`, scroll past Experience section — Skills section with categorized pill rows must be visible |
| Skills pills render with accent color | SKILLS-01 | Visual styling check | Verify each pill displays `text-(--accent)` color and underline matching existing Skill component |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 30s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
