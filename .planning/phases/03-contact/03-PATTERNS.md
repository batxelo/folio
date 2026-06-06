# Phase 3: Contact - Pattern Map

**Mapped:** 2026-06-06
**Files analyzed:** 5
**Analogs found:** 5 / 5

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|-------------------|------|-----------|----------------|---------------|
| `app/contact/page.tsx` | page | request-response | `app/archive/page.tsx` | role-match |
| `app/api/contact/route.ts` | route handler | request-response | none in codebase | no analog |
| `app/ui/components/contactform/index.tsx` | component (client) | event-driven | `app/ui/layout/sidebar/index.tsx` | role-match (client component with hooks) |
| `app/ui/components/contactform/contactform.types.ts` | types | — | `app/ui/components/cards/experience/experience.types.ts` | exact |
| `app/ui/layout/sidebar/index.tsx` | layout (modify) | event-driven | self | self |

---

## Pattern Assignments

### `app/contact/page.tsx` (page, request-response)

**Analog:** `app/archive/page.tsx`

**Imports pattern** (lines 1-4):
```typescript
import Projects from "../data/projects";
import { PLink, ProjectRow } from "../ui";
import { Metadata } from "next"
```

**Metadata export pattern** (lines 5-11):
```typescript
export const metadata: Metadata = {
    title: "Archive",
    robots: {
        index: false,
        follow: true
    }
}
```

**Page layout pattern** (lines 13-49): server component, no `"use client"`, default export named `[Name]Page`, wraps content in a single div with `lg:pt-24` padding, imports from `@/app/ui` barrel.

**Apply to contact page:**
- Keep server component (no `"use client"` — only `ContactForm` needs it)
- Export `metadata` with `title: "Contact"` and `robots: { index: false, follow: true }` (matches `app/robots.ts` intent)
- Layout: `<Sidebar />` + `<main>` following `app/page.tsx` pattern (lines 9-23 of `app/page.tsx`):

```typescript
// app/page.tsx lines 9-23 — sidebar+main wrapper to copy
return (
    <div className="lg:flex lg:justify-between lg:gap-4">
      <Sidebar />
      <main className="pt-24 lg:w-[52%] lg:py-24">
        {/* ContactForm here */}
      </main>
    </div>
);
```

---

### `app/api/contact/route.ts` (route handler, request-response)

**Analog:** No existing API route in the codebase.

**Pattern from CONTEXT.md canonical refs + Next.js App Router conventions:**
- File exports named async function `POST(req: Request)`
- Returns `NextResponse.json(...)` from `next/server`
- Reads body via `await req.json()`
- Validates all fields present + email format; returns `NextResponse.json({ error }, { status: 400 })` on failure
- Honeypot: if `website` field has a value, return `NextResponse.json({ ok: true }, { status: 200 })` silently
- Calls Resend client: `new Resend(process.env.RESEND_API_KEY)`
- Subject: `[Folio] {subject} — from {name}`
- Sets `replyTo: email` (sender's address)
- HTML body: inline styles only, `#f97316` for accent, light background

```typescript
// Structural skeleton (no analog — derive from Next.js docs pattern)
import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
    const { name, email, subject, message, website } = await req.json();

    // honeypot
    if (website) return NextResponse.json({ ok: true });

    // validation
    if (!name || !email || !subject || !message) {
        return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    // send
    const { error } = await resend.emails.send({ ... });
    if (error) return NextResponse.json({ error: 'Send failed' }, { status: 500 });

    return NextResponse.json({ ok: true });
}
```

---

### `app/ui/components/contactform/index.tsx` (component, event-driven)

**Analog:** `app/ui/layout/sidebar/index.tsx` — only `"use client"` component with hooks in the codebase.

**"use client" + hooks pattern** (lines 1-8 of sidebar):
```typescript
"use client"

import { SocialMediaCard, NavLink } from '@/app/ui';
import { useEffect, useState } from 'react';
import { navlinkProps } from '../navlink/navlink.types';
```

**Apply:** ContactForm needs `"use client"` at top, imports `useState` from `react`, no `useEffect` needed.

**FC<Props> component pattern** — from `app/ui/components/cards/experience/index.tsx` lines 1-6:
```typescript
import { FC } from "react";
import { xpProps } from "./experience.types";

const XpCard: FC<xpProps> = ({ path, title, body, ... }) => {
```

**Apply:** `const ContactForm: FC<contactformProps> = ({ ... }) => {`

**State pattern** (sidebar lines 15):
```typescript
const [active, setActive] = useState("");
```

**Apply for form:** multiple `useState` calls — one per field (name, email, subject, message) plus `status: 'idle' | 'submitting' | 'success' | 'error'`.

**Tailwind styling conventions** (sidebar line 72, navlink lines 8-17):
- Use `text-(--accent)`, `border-(--accent)`, `bg-(--accent-muted)` for focused/active states
- Button: `bg-(--accent)` base, `hover:bg-(--accent-hover)` on hover
- All styling via `className` — no CSS modules

**Section wrapper pattern** (experience section line 7):
```typescript
<section id="contact" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
```

**Apply:** wrap form in `<section id="contact">` with matching spacing classes.

**Honeypot field implementation:**
```tsx
{/* Hidden honeypot — bots fill this, humans don't */}
<input
    type="text"
    name="website"
    value={honeypot}
    onChange={(e) => setHoneypot(e.target.value)}
    className="hidden"
    tabIndex={-1}
    autoComplete="off"
    aria-hidden="true"
/>
```

---

### `app/ui/components/contactform/contactform.types.ts` (types file)

**Analog:** `app/ui/components/cards/experience/experience.types.ts` (exact pattern)

```typescript
// experience.types.ts — copy this interface shape exactly
export interface xpProps {
    title: string,
    company: string,
    path: string,
    body: string,
    period: string,
    local: string,
    duration: string,
    pastPositions?: string[],
    techs?: string[],
    skills: string[],
}
```

**Apply:**
```typescript
// contactform.types.ts
export interface contactformProps {
    // ContactForm takes no external props — all state is internal
    // Keep file for consistency with project convention
}
```

If no external props are needed, the file still exists (project convention: every component has a co-located `.types.ts`) and exports an empty or minimal interface. The component signature becomes `const ContactForm: FC = () => {`.

---

### `app/ui/layout/sidebar/index.tsx` (modify — add usePathname)

**File to modify:** lines 1-8 (imports) and lines 15, 44-52.

**Current imports** (lines 1-8):
```typescript
"use client"

import { SocialMediaCard, NavLink } from '@/app/ui';
import githubLogo from "@/public/github.svg"
import kaggleLogo from "@/public/kaggle.svg"
import { useEffect, useState } from 'react';
import { navlinkProps } from '../navlink/navlink.types';
import { socialMediaProps } from '../../components/cards/socialMedia/socialmedia.types';
```

**Add** `usePathname` import from `next/navigation`:
```typescript
import { usePathname } from 'next/navigation';
```

**Current active state init** (line 15):
```typescript
const [active, setActive] = useState("");
```

**Modify to:**
```typescript
const pathname = usePathname();
const [active, setActive] = useState(pathname === '/contact' ? '/contact' : "");
```

**Current navlinkList** (lines 44-52) — uncomment Contact entry:
```typescript
const navlinkList: navlinkProps[] = [
    { path: '#about', title: 'About', },
    { path: '#experience', title: 'Experience', },
    { path: '#skills', title: 'Skills', },
    { path: '#projects', title: 'Projects', },
    // { path: '#certifications', title: 'Certifications'},
    // { path: '#education', title: 'Education'},
    { path: '/contact', title: 'Contact'}   // <-- uncommented
];
```

**NavLink active comparison** (navlink/index.tsx line 11): `path === activePath` — `/contact` matches the string `/contact` exactly, so no NavLink changes needed. The `setActive?.(path)` onClick already handles click-based activation.

---

## Shared Patterns

### Component export convention
**Source:** All component files (e.g., `app/ui/components/cards/experience/index.tsx` line 39)
**Apply to:** `contactform/index.tsx`
```typescript
export default ContactForm;
```

### Barrel export registration
**Source:** `app/ui/components/index.ts` — must add `ContactForm` export after creating the component.
**Pattern:** inspect current barrel files and add matching line. No excerpt needed — pattern is `export { default as ContactForm } from './contactform';`.

### Absolute import alias
**Source:** All files — `@/app/` prefix for all internal imports.
**Apply to:** All new files.
```typescript
import { Sidebar } from '@/app/ui';
import ContactForm from '@/app/ui/components/contactform';
```

### No try/catch in components
**Source:** CONTEXT.md + codebase convention — no try/catch in component files. Error state managed via `status` state variable set from fetch response status.

---

## No Analog Found

| File | Role | Data Flow | Reason |
|------|------|-----------|--------|
| `app/api/contact/route.ts` | route handler | request-response | No API routes exist in the codebase yet |

---

## Metadata

**Analog search scope:** `app/` (all TS/TSX files)
**Files scanned:** 49
**Pattern extraction date:** 2026-06-06
