# Phase 2: Skills - Pattern Map

**Mapped:** 2026-06-04
**Files analyzed:** 8 (3 new, 5 modified)
**Analogs found:** 8 / 8

---

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|-------------------|------|-----------|----------------|---------------|
| `app/ui/components/skill/skill.types.ts` | model | transform | `app/ui/components/skill/skill.types.ts` (self — extend) | exact |
| `app/data/skills.ts` | model | transform | `app/data/experience.ts` | exact |
| `app/ui/components/skillcategory/index.tsx` | component | transform | `app/ui/components/cards/experience/index.tsx` | exact |
| `app/ui/components/sections/skills/index.tsx` | component | transform | `app/ui/components/sections/experience/index.tsx` | exact |
| `app/ui/components/sections/index.ts` | config | — | `app/ui/components/sections/index.ts` (self — extend) | exact |
| `app/ui/components/index.ts` | config | — | `app/ui/components/index.ts` (self — extend) | exact |
| `app/data/index.ts` | config | — | `app/data/index.ts` (self — extend) | exact |
| `app/page.tsx` | route | request-response | `app/page.tsx` (self — extend) | exact |

---

## Pattern Assignments

### `app/ui/components/skill/skill.types.ts` (model — extend existing)

**Analog:** itself (current content — extend, do not replace)

**Current content** (lines 1-3):
```typescript
export interface skillProps {
    title: string
}
```

**Add below existing** (append only):
```typescript
export interface skillCategoryProps {
    category: string
    skills: skillProps[]
}
```

**Key constraint (D-03):** `skillCategoryProps` lives here alongside `skillProps`. No separate `skillcategory.types.ts` file is created.

---

### `app/data/skills.ts` (model, transform — new file)

**Analog:** `app/data/experience.ts`

**Import pattern** (experience.ts lines 1-2):
```typescript
import React from 'react'
import { xpProps } from '../ui/components/cards/experience/experience.types'
```

**Adapted import for skills.ts:**
```typescript
import { skillCategoryProps } from '../ui/components/skill/skill.types'
```

**Data array pattern** (experience.ts lines 4-28):
```typescript
const Experience: xpProps[] = [
    {
        title: "~> Data Scientist",
        company: "Centro Infantil Progredir",
        // ...
    },
]

export default Experience
```

**Adapted for skills.ts:**
```typescript
const Skills: skillCategoryProps[] = [
    {
        category: "Languages",
        skills: [
            { title: "TypeScript" },
            // ...
        ]
    },
]

export default Skills
```

**Export name:** `Skills` (PascalCase, consistent with `Experiences`, `Projects`, `Education` in the data barrel).

---

### `app/ui/components/skillcategory/index.tsx` (component, transform — new file)

**Analog:** `app/ui/components/cards/experience/index.tsx`

**Import pattern** (experience card lines 1-4):
```typescript
import { FC } from "react";
import { xpProps } from "./experience.types";
import Link from "next/link";
import TechPill from "../../techpill";
```

**Adapted imports for SkillCategory:**
```typescript
import { FC } from 'react'
import { skillCategoryProps } from '@/app/ui/components/skill/skill.types'
import Skill from '@/app/ui/components/skill'
```

**FC<Props> core pattern** (experience card lines 6-38):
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

**Adapted for SkillCategory:**
```typescript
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

**Notes:**
- No `"use client"` — fully static server component, no hooks or event handlers.
- No co-located `.types.ts` file — types imported from `skill.types.ts` per D-03.
- `key={skill.title}` — titles unique within a category, natural key.
- `uppercase` Tailwind class handles visual transform; data stores title-case strings (`"Languages"`).

---

### `app/ui/components/sections/skills/index.tsx` (component, transform — new file)

**Analog:** `app/ui/components/sections/education/index.tsx` (simplest section — no trailing link)

**Full analog** (education/index.tsx lines 1-24):
```typescript
import React from 'react'
import edcuation from '@/app/data/education'
import { EducationCard } from '@/app/ui'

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

**Adapted for SkillsSection:**
```typescript
import React from 'react'
import Skills from '@/app/data/skills'
import { SkillCategory } from '@/app/ui'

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

**Key constraints:**
- `id="skills"` required — Sidebar's `IntersectionObserver` queries `section[id]`; omitting it breaks scroll tracking.
- Section wrapper class is verbatim from all other sections: `mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24`.
- No `"use client"` — static server component.

---

### `app/ui/components/sections/index.ts` (config — extend existing)

**Analog:** itself

**Current content** (lines 1-5):
```typescript
export { default as CertificationsSection } from "./certifications"
export { default as ProjectsSection } from "./projects"
export { default as ExperienceSection } from "./experience"
export { default as AboutSection } from "./about"
export { default as EducationSection } from "./education"
```

**Add one line:**
```typescript
export { default as SkillsSection } from "./skills"
```

**Why this is sufficient for page.tsx:** `app/ui/components/index.ts` already has `export * from './sections'`, and `app/ui/index.ts` re-exports `app/ui/components/index.ts`. The existing import in `app/page.tsx` (`from "./ui"`) will pick up `SkillsSection` automatically once this line is added.

---

### `app/ui/components/index.ts` (config — extend existing)

**Analog:** itself

**Current content** (lines 1-3):
```typescript
export * from './cards/'
export { default as PLink } from './plink'
export * from './sections'
```

**Add one line** (SkillCategory is NOT under sections/, needs explicit export):
```typescript
export { default as SkillCategory } from './skillcategory'
```

---

### `app/data/index.ts` (config — extend existing)

**Analog:** itself

**Current content** (lines 1-4):
```typescript
export { default as Experiences } from './experience'
export { default as Certifications } from './certifications'
export { default as Education } from './education'
export { default as Projects } from './projects'
```

**Add one line:**
```typescript
export { default as Skills } from './skills'
```

---

### `app/page.tsx` (route — extend existing)

**Analog:** itself

**Current content** (lines 1-21):
```typescript
import { AboutSection, Footer, Sidebar, } from "@/app/ui";
import { EducationSection, CertificationsSection, ProjectsSection, ExperienceSection } from "./ui";

export default function Home() {
  return (
    <div className="lg:flex lg:justify-between lg:gap-4">
      <Sidebar />
      <main className="pt-24 lg:w-[52%] lg:py-24">
        <AboutSection />
        <ExperienceSection />
        {/* <CertificationsSection /> */}
        <ProjectsSection />
        <EducationSection />
        <Footer />
      </main>
    </div>
  );
}
```

**Two changes required:**
1. Add `SkillsSection` to the destructured import on line 2.
2. Insert `<SkillsSection />` between `<ExperienceSection />` and `<ProjectsSection />`.

**Result:**
```typescript
import { AboutSection, Footer, Sidebar, } from "@/app/ui";
import { EducationSection, CertificationsSection, ProjectsSection, ExperienceSection, SkillsSection } from "./ui";

export default function Home() {
  return (
    <div className="lg:flex lg:justify-between lg:gap-4">
      <Sidebar />
      <main className="pt-24 lg:w-[52%] lg:py-24">
        <AboutSection />
        <ExperienceSection />
        {/* <CertificationsSection /> */}
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <Footer />
      </main>
    </div>
  );
}
```

---

## Shared Patterns

### FC<Props> Component Structure
**Source:** `app/ui/components/cards/experience/index.tsx` (lines 1, 6, 40)
**Apply to:** `skillcategory/index.tsx`
```typescript
import { FC } from "react";
// ...
const ComponentName: FC<ComponentProps> = ({ ...fields }) => {
    return ( /* JSX */ )
}
export default ComponentName;
```

### Section Wrapper
**Source:** `app/ui/components/sections/experience/index.tsx` (line 7), `app/ui/components/sections/education/index.tsx` (line 7)
**Apply to:** `sections/skills/index.tsx`
```typescript
<section id="[slug]" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
```

### Barrel Export Line Format
**Source:** `app/ui/components/sections/index.ts` (lines 1-5)
**Apply to:** all three barrel files being updated
```typescript
export { default as ComponentName } from "./directory-name"
```

### Data File Structure
**Source:** `app/data/experience.ts` (lines 1-29)
**Apply to:** `app/data/skills.ts`
```typescript
import { TypeProps } from '../ui/components/[component]/[component].types'

const DataName: TypeProps[] = [ /* typed array */ ]

export default DataName
```

### Accent Color System
**Source:** `app/ui/components/skill/index.tsx` (line 6)
**Apply to:** SkillCategory visual design — use `text-(--accent)` and `border-(--accent)` conventions, matching the existing Skill pill.
```typescript
className='text-(--accent) border-b border-(--accent)'
```

---

## No Analog Found

All files in this phase have direct analogs in the codebase. No files require falling back to RESEARCH.md patterns.

---

## Metadata

**Analog search scope:** `app/ui/components/`, `app/ui/components/sections/`, `app/ui/components/cards/`, `app/data/`
**Files scanned:** 12
**Pattern extraction date:** 2026-06-04
