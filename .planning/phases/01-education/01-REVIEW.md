---
phase: 01-education
reviewed: 2026-06-04T00:00:00Z
depth: standard
files_reviewed: 4
files_reviewed_list:
  - app/ui/components/cards/education/index.tsx
  - app/ui/components/sections/education/index.tsx
  - app/ui/components/cards/index.ts
  - app/page.tsx
findings:
  critical: 0
  warning: 3
  info: 4
  total: 7
status: issues_found
---

# Phase 01: Code Review Report

**Reviewed:** 2026-06-04T00:00:00Z
**Depth:** standard
**Files Reviewed:** 4
**Status:** issues_found

## Summary

Reviewed the education section implementation: `EducationCard` component, `EducationSection` section wrapper, the cards barrel export, and the home page (`app/page.tsx`). The feature is functional and wired up correctly end-to-end. No critical bugs or security issues found. Three warnings cover a consistent misspelling embedded in the public API surface, a missing `React` import used only via the new JSX transform (fine for this stack but inconsistent with sibling files), and the use of `title` as a React list key when it is not guaranteed to be unique. Four info-level items address dead import, a Tailwind class that does nothing, and the `conclusionYear` union type oddity.

---

## Warnings

### WR-01: Typo `instituiton` baked into public interface and prop names

**File:** `app/ui/components/cards/education/education.types.ts:2` / `app/ui/components/cards/education/index.tsx:4,9` / `app/ui/components/sections/education/index.tsx:14` / `app/data/education.ts:3-14`

**Issue:** The field name `instituiton` (extra `u`) is misspelled in the TypeScript interface, the component props, the section that passes the prop, and the data array. Because this misspelling is carried through all four layers simultaneously the TypeScript compiler raises no error — the contract is internally consistent but publicly wrong. Any future consumer (another section, a CMS integration, a test fixture) that uses the correct spelling `institution` will get a compile error and be forced to perpetuate the typo.

**Fix:** Rename across all four files in one atomic change:

```ts
// education.types.ts
export interface educationProps {
    title: string;
    institution: string;   // was: instituiton
    conclusionYear: string | number;
}
```

```tsx
// cards/education/index.tsx
const EducationCard: FC<educationProps> = ({ title, institution, conclusionYear }) => {
    return (
        <li className="mb-8">
            <div className="flex flex-col gap-1">
                <b>{title}</b>
                <p>{institution} · {conclusionYear}</p>
            </div>
        </li>
    )
}
```

```tsx
// sections/education/index.tsx
<EducationCard
    key={item.title}
    title={item.title}
    institution={item.institution}
    conclusionYear={item.conclusionYear}
/>
```

```ts
// data/education.ts
const education: educationProps[] = [
    { title: "Computer Engineer", institution: "ISPTEC", conclusionYear: "2027" },
    { title: "IT Technician", institution: "Instituto Polivalente Edik Ramon", conclusionYear: "2017" },
]
```

---

### WR-02: `key` prop uses `item.title`, which is not guaranteed to be unique

**File:** `app/ui/components/sections/education/index.tsx:12`

**Issue:** `key={item.title}` will silently produce duplicate-key warnings (and incorrect reconciliation) if two entries share the same degree title. The `educationProps` interface has no `id` field and `title` has no uniqueness constraint. The same pattern appears in `ExperienceSection` and `ProjectsSection`, but those sections are out of scope for this review. React will render the UI, but items with duplicate keys will lose state and produce console warnings in development.

**Fix:** Either add a stable `id` field to `educationProps` and the data array, or use the array index as a fallback since this is static, non-reordering data:

```tsx
{education.map((item, index) => (
    <EducationCard
        key={`education-${index}`}
        ...
    />
))}
```

A dedicated `id` field is preferred for long-term maintainability:

```ts
export interface educationProps {
    id: string;
    title: string;
    institution: string;
    conclusionYear: string | number;
}
```

---

### WR-03: Misspelled variable name `edcuation` propagated through two files

**File:** `app/data/education.ts:3` / `app/ui/components/sections/education/index.tsx:2-9`

**Issue:** The exported default is declared as `const edcuation` (transposed letters) and imported under the same misspelled name in `EducationSection`. TypeScript resolves this because both sides use the same spelling, but the variable name is misleading when reading either file in isolation and will confuse any developer who tries to import the data module under the conventional name.

**Fix:** Rename the constant and update the import:

```ts
// data/education.ts
const education: educationProps[] = [ ... ]
export default education
```

```tsx
// sections/education/index.tsx
import education from '@/app/data/education'
...
{education.map((item) => ( ... ))}
```

---

## Info

### IN-01: Unused `React` import in `EducationSection`

**File:** `app/ui/components/sections/education/index.tsx:1`

**Issue:** `import React from 'react'` is present but not used. React 19 with the automatic JSX transform does not require this import. It is dead code and will trigger an ESLint `no-unused-vars` warning. This pattern also appears in `ExperienceSection` and `ProjectsSection` (out of scope), so it may be a copy-paste artifact.

**Fix:** Remove the import:

```tsx
// Remove line 1:
// import React from 'react'
import education from '@/app/data/education'
import { EducationCard } from '@/app/ui'
```

---

### IN-02: `list-style-none` is not a valid Tailwind CSS v4 utility

**File:** `app/ui/components/sections/education/index.tsx:8`

**Issue:** `className="list-style-none"` is not a Tailwind utility class. The correct class to remove list bullets is `list-none`. Tailwind CSS v4 will not generate any styles for `list-style-none`, so the `<ul>` will render with default browser bullet styling. The same class appears in `ExperienceSection` and `ProjectsSection`; `EducationSection` copied it verbatim.

**Fix:**

```tsx
<ul className="list-none">
```

---

### IN-03: `conclusionYear` accepts `string | number` but all data uses `string`

**File:** `app/ui/components/cards/education/education.types.ts:4`

**Issue:** The `conclusionYear` field is typed as `string | number`, but every entry in `app/data/education.ts` passes a string (`"2027"`, `"2017"`). The union type adds unnecessary complexity: callers must handle both cases and the rendered output `{conclusionYear}` works equally for both only because React coerces numbers to strings. If the intent is always a year string, use `string`. If numeric years are genuinely needed, document why.

**Fix:** Narrow the type unless a numeric path is actually required:

```ts
conclusionYear: string;
```

---

### IN-04: `EducationSection` uncommented in `page.tsx` without a section heading

**File:** `app/page.tsx:16` / `app/ui/components/sections/education/index.tsx:7-21`

**Issue:** `EducationSection` is now rendered in `page.tsx` (line 16), but the section contains no visible heading (e.g., an `<h2>Education</h2>`). Every other rendered section (`AboutSection`, `ExperienceSection`, `ProjectsSection`) includes a heading that the Sidebar's IntersectionObserver-driven navigation uses to label the active link. Without a heading, the education section will appear visually disconnected from the navigation pattern and may confuse screen readers. Additionally, if the Sidebar's navigation list includes an "Education" entry, the IntersectionObserver relies on the `id="education"` attribute (which is present) but the visible anchor text in the main content area will be absent for sighted users.

**Fix:** Add a consistent section heading that matches the pattern used by sibling sections:

```tsx
<section id="education" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
    <h2 className="text-sm font-bold uppercase tracking-widest text-(--accent) mb-6">Education</h2>
    <ul className="list-none">
        ...
    </ul>
</section>
```

---

_Reviewed: 2026-06-04T00:00:00Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: standard_
