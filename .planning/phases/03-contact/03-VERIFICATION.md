---
phase: 03-contact
status: human_needed
verified_at: 2026-06-06T01:09:28Z
score: 11/11 automated must-haves verified
human_verification:
  - test: "Submit the contact form with valid data and confirm Marcelo receives the email at mail@m-bastos.com"
    expected: "Email arrives in Marcelo's inbox with subject '[Folio] {subject} — from {name}', reply-to set to the submitter's address, and readable HTML body"
    why_human: "Requires RESEND_API_KEY set on Vercel and an actual email send — cannot verify without live credentials"
  - test: "On /contact, the Contact nav link in the sidebar is highlighted in its active/accent style on initial page load"
    expected: "Contact link renders with the accent colour active style, not the default muted style"
    why_human: "Visual active-link styling driven by usePathname() — requires a browser rendering the page"
  - test: "Submit the form and observe the 'Sending...' disabled-button state"
    expected: "Button text changes to 'Sending…' and is non-interactive during the in-flight request"
    why_human: "Requires observing the transient submitting state in a browser — cannot be verified statically"
  - test: "After a successful submission, confirm the form is gone and only the confirmation text is shown"
    expected: "'Message sent. I'll get back to you soon.' appears; no form fields are visible"
    why_human: "Requires a live end-to-end submission cycle with RESEND_API_KEY configured"
---

# Verification — Phase 03: contact

**Phase Goal:** Add a working contact form to the portfolio — a visitor can navigate to /contact, fill out their name, email, subject, and message, submit the form, and receive confirmation that their message was sent. Marcelo receives the message by email via Resend.

**Verified:** 2026-06-06T01:09:28Z
**Status:** HUMAN NEEDED
**Re-verification:** No — initial verification

---

## Goal Check

All automated must-haves are verified. The implementation is complete and substantive — no stubs, no orphaned artifacts, no unwired data flows. End-to-end delivery to Marcelo's inbox and the visual/interactive behaviors require manual confirmation with live credentials.

---

## Must-Haves

### Plan 03-01: API Route Handler

| # | Truth / Artifact | Status | Evidence |
|---|-----------------|--------|----------|
| 1 | POST to /api/contact with valid body triggers Resend email to mail@m-bastos.com | VERIFIED | `route.ts` line 22–87: `resend.emails.send({ to: 'mail@m-bastos.com', ... })` wired and guarded |
| 2 | POST missing any required field returns HTTP 400 | VERIFIED | `route.ts` lines 12–14: presence check returns `{ error: 'Invalid submission.' }` with status 400 |
| 3 | POST with malformed email returns HTTP 400 | VERIFIED | `route.ts` lines 17–19: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` regex check returns 400 |
| 4 | POST where honeypot field 'website' has a value returns HTTP 200 without sending | VERIFIED | `route.ts` line 9: `if (website) return NextResponse.json({ ok: true })` — before validation and send |
| 5 | RESEND_API_KEY is read only server-side and never sent to the client | VERIFIED | Key only appears in `app/api/contact/route.ts:5` (server route); not referenced in any `NEXT_PUBLIC_*` var or any client component |
| 6 | `app/api/contact/route.ts` — exports POST handler with Resend send | VERIFIED | File exists, 88 lines, substantive; `export async function POST`, `resend.emails.send`, `replyTo` all present |
| 7 | `.env.example` — documents RESEND_API_KEY | VERIFIED | Line 4: `RESEND_API_KEY=` with no committed secret value |
| 8 | Key link: route.ts → resend via `resend.emails.send` | VERIFIED | Import `Resend` from `resend` at line 2; `resend.emails.send(...)` at line 22 |

**Jest suite:** 11/11 tests PASS (`npx jest app/api/contact/__tests__/route.test.ts`)

### Plan 03-02: Sidebar Navigation

| # | Truth / Artifact | Status | Evidence |
|---|-----------------|--------|----------|
| 9 | Sidebar shows a 'Contact' link pointing to /contact | VERIFIED | `sidebar/index.tsx` line 53: `{ path: '/contact', title: 'Contact'}` in `navlinkList` (uncommented) |
| 10 | usePathname initializes active state on /contact | VERIFIED | Lines 7, 16–17: `usePathname` imported; `useState(pathname === '/contact' ? '/contact' : "")` |
| 11 | Existing scroll-tracking IntersectionObserver unchanged | VERIFIED | Lines 19–43 of sidebar unchanged; `sections.forEach(section => observer.observe(section))` intact |

### Plan 03-03: ContactForm UI + Contact Page

| # | Truth / Artifact | Status | Evidence |
|---|-----------------|--------|----------|
| 12 | /contact shows heading, intro, and 4 required fields | VERIFIED | `contactform/index.tsx`: `<h2>Get in touch</h2>`, `<p>` intro, Name/Email/Subject/Message each with `required` attribute |
| 13 | All four visible fields have HTML5 required attribute | VERIFIED | Lines 55, 68, 80, 92 each have `required` |
| 14 | Submitting valid data POSTs to /api/contact; success replaces form | VERIFIED | `handleSubmit` at line 14: `fetch('/api/contact', { method: 'POST', ... })`; `if (res.ok) setStatus('success')`; JSX at line 34 conditionally renders only the confirmation `<p>` when `status === 'success'` |
| 15 | Button is disabled and reads 'Sending…' while submitting | VERIFIED | Line 101: `disabled={status === 'submitting'}`; line 104: `{status === 'submitting' ? 'Sending…' : 'Send'}` (unicode ellipsis U+2026 confirmed) |
| 16 | On failure, inline error appears and form stays filled | VERIFIED | Lines 108–110: `{status === 'error' && <p>Something went wrong. Please try again.</p>}`; no state reset on error path |
| 17 | Hidden honeypot input named 'website' present | VERIFIED | Lines 40–49: `<input type="text" name="website" ... className="hidden" tabIndex={-1} aria-hidden="true" />` |
| 18 | `app/ui/components/contactform/index.tsx` — client form component | VERIFIED | 117 lines, substantive; `"use client"` line 1, FC pattern, all state and fetch wired |
| 19 | `app/ui/components/contactform/contactform.types.ts` — props interface | VERIFIED | Exports `contactformProps`; eslint-disable for empty interface per project lint rule |
| 20 | `app/contact/page.tsx` — renders Sidebar + ContactForm | VERIFIED | Lines 1, 12–21: imports both from `@/app/ui`; no `"use client"` (server component); `metadata.robots.index: false` |
| 21 | `app/ui/components/index.ts` — ContactForm barrel export | VERIFIED | Line 2: `export { default as ContactForm } from './contactform'` |
| 22 | Key link: contactform → /api/contact via fetch POST | VERIFIED | `index.tsx` line 17: `fetch('/api/contact', { method: 'POST', ... })` |
| 23 | Key link: contact/page.tsx → ContactForm via @/app/ui barrel | VERIFIED | `page.tsx` line 1 import; `<ContactForm />` at line 17; `app/ui/index.ts` → `components/index.ts` → `contactform/index.tsx` chain intact |

---

## Requirements Traceability

| Req ID | Description | Status | Evidence |
|--------|-------------|--------|----------|
| CONTACT-01 | Visitor can fill in a contact form with Name, Email, Subject, and Message fields | VERIFIED | `/contact` page renders ContactForm with all 4 labeled, required fields (Plans 03-02 + 03-03) |
| CONTACT-02 | Submitted form delivers an email to mail@m-bastos.com via Resend API | VERIFIED (automated) / HUMAN for live delivery | Route handler POSTs to Resend with correct `to`, `replyTo`, `subject`, and inline HTML. Live delivery requires human check with RESEND_API_KEY on Vercel |
| CONTACT-03 | After successful submission, the form is replaced by a success message | VERIFIED | `status === 'success'` renders `<p>Message sent. I'll get back to you soon.</p>` and no form fields (Plan 03-03) |

No orphaned requirement IDs. All three CONTACT-* IDs declared across the plans are accounted for and verified in the codebase.

---

## Anti-Patterns Scan

Files scanned: `app/api/contact/route.ts`, `app/ui/components/contactform/index.tsx`, `app/ui/components/contactform/contactform.types.ts`, `app/contact/page.tsx`, `app/ui/layout/sidebar/index.tsx`

| Pattern | Result |
|---------|--------|
| TBD / FIXME / XXX markers | None found |
| TODO / HACK / PLACEHOLDER | None found |
| Empty implementations (`return null`, `return {}`) | None found |
| Hardcoded empty state rendered to user | None found |
| Fetch call without response handling | None — `res.ok` branch is handled |
| RESEND_API_KEY exposed client-side | None — server-only route |

No blockers or warnings found.

---

## Behavioral Spot-Checks

| Behavior | Check | Result |
|----------|-------|--------|
| Route handler exports POST | `grep 'export async function POST' app/api/contact/route.ts` | PASS |
| Resend send wired | `grep 'resend.emails.send' app/api/contact/route.ts` | PASS |
| Honeypot before validation | `if (website)` at line 9, presence check at line 12 | PASS |
| Error returns generic message only | Line 85: `'Something went wrong.'` — no recipient address | PASS |
| Jest suite passes | `npx jest app/api/contact/__tests__/route.test.ts` | PASS — 11/11 |
| ContactForm uses client directive | Line 1: `"use client"` | PASS |
| Fetch body includes honeypot | `JSON.stringify({ name, email, subject, message, website })` line 20 | PASS |
| Em dash in subject format (D-10) | U+2014 byte sequence confirmed in route.ts | PASS |

---

## Human Verification Required

### 1. End-to-end email delivery

**Test:** Set `RESEND_API_KEY` on Vercel (or locally in `.env`), navigate to `/contact`, submit the form with valid data.
**Expected:** Marcelo receives an email at `mail@m-bastos.com` with subject `[Folio] {subject} — from {name}`, reply-to pointing to the submitter's address, and the inline-styled HTML body showing name/email/subject/message.
**Why human:** Requires live Resend API credentials and actual email delivery — cannot be verified programmatically without secrets.

### 2. Contact nav active styling on /contact

**Test:** Navigate to `/contact` and inspect the sidebar nav.
**Expected:** The Contact link renders with the accent (orange) active style; other section links render in their default muted style.
**Why human:** Visual active-link styling driven by `usePathname()` — requires a browser render.

### 3. Sending... button state during submission

**Test:** Submit the form and observe the submit button during the in-flight request.
**Expected:** Button text changes to 'Sending…' and is disabled (non-clickable, reduced opacity) for the duration of the request.
**Why human:** The submitting state is transient and requires observing a live request cycle.

### 4. Success replaces form (end-to-end)

**Test:** Complete a successful submission (requires RESEND_API_KEY).
**Expected:** The form disappears entirely; only 'Message sent. I'll get back to you soon.' is shown in its place. No form fields, no submit button, no error message.
**Why human:** Requires the live success path; static analysis already confirms the conditional render logic is correct.

---

## Verdict

**HUMAN NEEDED**

All 11/11 automated must-haves are VERIFIED. No stubs, no orphaned artifacts, no unwired data flows, no debt markers. All three requirement IDs (CONTACT-01, CONTACT-02, CONTACT-03) have implementation evidence. The phase goal is structurally complete.

The four human verification items above are required before marking the phase fully PASSED — they cover live email delivery (CONTACT-02's delivery proof) and the visual/transient UI behaviors that cannot be verified by static analysis.

---

_Verified: 2026-06-06T01:09:28Z_
_Verifier: Claude (gsd-verifier)_
