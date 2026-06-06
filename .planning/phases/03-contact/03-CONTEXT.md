# Phase 3: Contact - Context

**Gathered:** 2026-06-06
**Status:** Ready for planning

<domain>
## Phase Boundary

Replace the `/contact` stub with a functional contact page. Build a `"use client"` contact form component with Name, Email, Subject, and Message fields. On submit, POST to a Next.js Route Handler at `app/api/contact/route.ts` which validates the input server-side and sends the message via Resend API to `mail@m-bastos.com`. A successful submission replaces the form with a confirmation message. The page uses the existing Sidebar layout. Add "Contact" to the sidebar nav (uncomment existing commented-out entry). Add a honeypot hidden field for spam mitigation.

</domain>

<decisions>
## Implementation Decisions

### Page Layout
- **D-01:** `/contact` uses the **existing Sidebar component** — same sidebar-on-left, main-content-on-right layout as the home page. No new layout code needed. Claude's discretion.
- **D-02:** Form area has a **heading + short intro sentence** (e.g., "Get in touch" + "Fill out the form below and I'll get back to you.").
- **D-03:** **Add "Contact" to the sidebar nav** — uncomment the existing commented-out entry `{ path: '/contact', title: 'Contact'}` at `app/ui/layout/sidebar/index.tsx:51`.
- **D-04:** The "Contact" nav link is a **plain route link, active when on `/contact`**. No scroll tracking needed (no sections to observe). The Sidebar's active state needs to be initialized to `/contact` when on the contact page — use `usePathname()` inside Sidebar (already a `"use client"` component) to detect the route and set initial active state accordingly.

### Submission Feedback
- **D-05:** While submitting: **disable the submit button and change its text to "Sending…"**. No spinner. Simple, communicates progress without extra UI.
- **D-06:** On error: **inline error message below the form** — "Something went wrong. Please try again." Form stays filled for retry. Do NOT expose `mail@m-bastos.com` or any direct contact fallback in the error message.
- **D-07:** All fields required — use HTML5 `required` attribute on all inputs. No optional fields.
- **D-08:** **Both client (HTML5) + server-side validation** — Route Handler checks all fields are present and email is a valid format; returns 400 on invalid input. Defends against direct API calls.

### Spam Mitigation
- **D-09:** **Honeypot field only** — a hidden `<input>` (e.g., `name="website"`) that real users never see or fill. If it arrives with a value in the Route Handler, silently return 200 (don't reveal detection). Zero extra dependencies, zero user friction. Rate limiting is disproportionate complexity for a portfolio.

### Email Format
- **D-10:** Subject line: `[Folio] {subject} — from {name}` (e.g., `[Folio] Job opportunity — from John Smith`). Tagged for easy filtering.
- **D-11:** **HTML email body** with a light background (not dark) and accent color `#f97316` hardcoded for labels/headers. CSS custom properties (`--accent`, `--accent-muted`) are not usable in email clients — use inline styles only. Accent color from `app/globals.css`: `--accent: #f97316`.
- **D-12:** **Set `replyTo` to the sender's email address** so Marcelo can reply directly from his inbox.

### Success State
- **D-13:** Successful submission **replaces the form** with a brief confirmation message. Claude's discretion for exact wording — warm, brief, fits portfolio tone (e.g., "Message sent. I'll get back to you soon.").
- **D-14:** Success state has **no additional CTA or navigation link** — the sidebar nav remains visible and the visitor can navigate freely.

### Claude's Discretion
- Page layout (sidebar vs. standalone) → sidebar chosen by Claude
- Success message exact text → Claude's call, brief and warm

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Page integration points
- `app/contact/page.tsx` — Current stub to replace; route for the contact form
- `app/ui/layout/sidebar/index.tsx` — Sidebar component with `navlinkList` (line 44–51); "Contact" entry is commented out at line 51 — uncomment it; `usePathname` integration needed here
- `app/ui/layout/navlink/index.tsx` — NavLink component; `path === activePath` comparison drives active styling
- `app/ui/layout/navlink/navlink.types.ts` — `navlinkProps` interface: `{ path, title, activePath?, setActive? }`

### API route (new file)
- `app/api/contact/route.ts` — Create this file; POST handler receives `{ name, email, subject, message, website }` (website = honeypot); validate, call Resend, return JSON

### Styling reference
- `app/globals.css` — accent color: `--accent: #f97316`, `--accent-hover: #ea580c`, `--accent-muted: #f9731620`
- `app/page.tsx` — Home page layout pattern: `<Sidebar />` + `<main>` content sections

### Existing section/component patterns to follow
- `app/ui/components/sections/experience/index.tsx` — canonical section wrapper pattern
- `app/ui/components/cards/experience/index.tsx` — FC<Props> pattern reference

### Planning inputs
- `.planning/ROADMAP.md` §Phase 3 — goal and success criteria
- `.planning/REQUIREMENTS.md` — CONTACT-01, CONTACT-02, CONTACT-03

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `Sidebar` component (`app/ui/layout/sidebar/index.tsx`): already `"use client"`, manages `active` state via IntersectionObserver — extend it to also detect `/contact` route via `usePathname()` from `next/navigation`
- `NavLink` component: already handles active styling via `path === activePath` comparison — no changes needed to NavLink itself
- Tailwind accent utilities: `text-(--accent)`, `border-(--accent)`, `bg-(--accent-muted)` — use these for form field focus rings and button styling

### Established Patterns
- `"use client"` directive: only needed where React hooks or interactivity exist — contact form component needs it (`useState` for form fields, loading state, success/error state)
- Component location: new form component goes in `app/ui/components/` following the existing structure, e.g., `app/ui/components/contactform/index.tsx` + `contactform.types.ts`
- Server-side Route Handler: `app/api/contact/route.ts` — `export async function POST(req: Request)` pattern, returns `NextResponse.json(...)`

### Integration Points
- `app/contact/page.tsx`: replace stub; import and render `ContactForm` component; this page itself can be a server component — only the form needs `"use client"`
- `app/ui/layout/sidebar/index.tsx` line 51: uncomment `{ path: '/contact', title: 'Contact'}` and add `usePathname()` check to initialize `active` state to `/contact` when on the contact route
- `app/robots.ts`: currently disallows `/contact` from crawlers — leave unchanged (contact page intentionally not indexed)

### Package requirement
- `resend` npm package — needs to be installed (`npm install resend`); not currently in `package.json`

</code_context>

<specifics>
## Specific Ideas

- Email subject format: `[Folio] {subject} — from {name}` — tagged for filtering
- Email HTML body: light background, inline styles, accent color `#f97316` hardcoded
- Error message: "Something went wrong. Please try again." — no email fallback exposed
- Honeypot field name: `website` (common convention bots fill in automatically)
- Resend `replyTo`: set to the sender's email so replies go directly to the visitor

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 3-Contact*
*Context gathered: 2026-06-06*
