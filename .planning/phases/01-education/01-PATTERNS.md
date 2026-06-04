# Phase 01: Education - Pattern Map

**Mapped:** 2026-06-04
**Files analyzed:** 3
**Analogs found:** 3 / 3

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|---|---|---|---|---|
| `app/ui/components/cards/education/index.tsx` | component (card) | transform | `app/ui/components/cards/experience/index.tsx` | role-match |
| `app/ui/components/sections/education/index.tsx` | component (section) | transform | `app/ui/components/sections/experience/index.tsx` | exact |
| `app/page.tsx` | route | request-response | self (uncomment only) | n/a |

---

## Pattern Assignments

### `app/ui/components/cards/education/index.tsx` (component/card, transform)

**Analog:** `app/ui/components/cards/experience/index.tsx`

**Imports pattern** (lines 1-3):
```typescript
import { FC } from "react";
import { xpProps } from "./experience.types";
```
Apply as:
```typescript
import { FC } from "react";
import { educationProps } from "./education.types";
```

**Core card pattern** (lines 6-37):
```typescript
const XpCard: FC<xpProps> = ({ path, title, body, ... }) => {
    return (<>
        <li className="mb-12 rounded-xs flex gap-8">
            ...
        </li>
    </>)
}
export default XpCard;
```

**Layout decision (D-01):** Education data has no duration range — do NOT use the sideways-lr year column from XpCard. Use a compact two-line inline layout instead:
- Line 1: `<b>{title}</b>` (degree name)
- Line 2: `{instituiton}` ~ `{conclusionYear}` (institution + year as supporting detail)

Recommended markup:
```typescript
const EducationCard: FC<educationProps> = ({ title, instituiton, conclusionYear }) => {
    return (
        <li className="mb-8">
            <div className="flex flex-col gap-1">
                <b>{title}</b>
                <p>{instituiton} · {conclusionYear}</p>
            </div>
        </li>
    )
}
export default EducationCard;
```

**No tech pills, no body text, no Link** — educationProps has no `path`, `techs`, or `body` fields.

---

### `app/ui/components/sections/education/index.tsx` (component/section, transform)

**Analog:** `app/ui/components/sections/experience/index.tsx` (exact match)

**Full pattern** (lines 1-37):
```typescript
import Experience from '@/app/data/experience'
import { PLink, XpCard } from '@/app/ui'
import React from 'react'

const ExperienceSection = () => {
    return (
        <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
            <ul className="list-style-none">
                {Experience.map((item) => {
                    return (
                        <XpCard
                            key={item.title}
                            ...props
                        />
                    )
                })}
            </ul>
            <div className="mt-12">
                <PLink ... />
            </div>
        </section>
    )
}
export default ExperienceSection
```

Apply as (no PLink — education has no resume/archive link):
```typescript
import edcuation from '@/app/data/education'
import { EducationCard } from '@/app/ui'
import React from 'react'

const EducationSection = () => {
    return (
        <section id="education" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
            <ul className="list-style-none">
                {edcuation.map((item) => {
                    return (
                        <EducationCard
                            key={item.title}
                            title={item.title}
                            instituiton={item.instituiton}
                            conclusionYear={item.conclusionYear}
                        />
                    )
                })}
            </ul>
        </section>
    )
}
export default EducationSection
```

**Key differences from ExperienceSection:**
- `id="education"` not `"experience"`
- Import from `@/app/data/education` (note: exported variable is `edcuation` — typo in source, match exactly)
- No `PLink` footer div — education has no external link
- No `.slice()` — render all entries (only 2)

---

### `app/page.tsx` (route, uncomment only)

**Change:** Line 16 only. Remove comment wrapper from `{/* <EducationSection /> */}`.

**Before** (line 16):
```tsx
        {/* <EducationSection /> */}
```

**After** (line 16):
```tsx
        <EducationSection />
```

`EducationSection` is already imported on line 2 — no import change needed.

Section placement per D-02: After `<ProjectsSection />`, before `<Footer />` — this matches the current commented-out position exactly.

---

## Shared Patterns

### Section wrapper className
**Source:** `app/ui/components/sections/experience/index.tsx` line 7
**Apply to:** `EducationSection`
```tsx
className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
```

### Card list wrapper
**Source:** `app/ui/components/sections/experience/index.tsx` line 8
**Apply to:** `EducationSection`
```tsx
<ul className="list-style-none">
```

### Card list item base
**Source:** `app/ui/components/cards/experience/index.tsx` line 8
**Apply to:** `EducationCard`
```tsx
<li className="mb-12 rounded-xs ...">
```
Education cards are simpler (2 fields, no body) — `mb-8` is appropriate instead of `mb-12`.

### FC export pattern
**Source:** `app/ui/components/cards/experience/index.tsx` lines 1, 6, 39
**Apply to:** `EducationCard`
```typescript
import { FC } from "react";
const XpCard: FC<xpProps> = ({ ... }) => { ... }
export default XpCard;
```

### Barrel export check
Verify `app/ui/components/cards/index.ts` and `app/ui/components/sections/index.ts` already export `EducationCard` and `EducationSection`. The CONTEXT.md notes these may already be included — confirm before adding.

---

## No Analog Found

None — all three files have clear analogs.

---

## Metadata

**Analog search scope:** `app/ui/components/sections/`, `app/ui/components/cards/`, `app/page.tsx`, `app/data/`
**Files scanned:** 7
**Pattern extraction date:** 2026-06-04
