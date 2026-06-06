---
phase: 03-contact
fixed_at: 2026-06-06T07:35:00Z
review_path: .planning/phases/03-contact/03-REVIEW.md
iteration: 1
findings_in_scope: 6
fixed: 6
skipped: 0
status: all_fixed
---

# Phase 03: Code Review Fix Report

**Fixed at:** 2026-06-06T07:35:00Z
**Source review:** .planning/phases/03-contact/03-REVIEW.md
**Iteration:** 1

**Summary:**
- Findings in scope: 6 (CR-01, CR-02, CR-03, WR-01, WR-02, WR-03)
- Fixed: 6
- Skipped: 0

## Fixed Issues

### CR-01: HTML Injection via Unsanitized `name`, `email`, and `subject` in Email Template

**Files modified:** `app/api/contact/route.ts`
**Commit:** 9cc3d44
**Applied fix:** Added `escapeHtml()` helper that escapes `&`, `<`, `>`, `"`. Applied to all four user-supplied fields (`name`, `email`, `subject`, `message`) before template interpolation. Replaced the old per-field inline `.replace()` on `message` (which missed `&`). Template now uses `safeName`, `safeEmail`, `safeSubject`, `safeMessage` throughout, including the footer paragraph.

---

### CR-02: Unhandled `fetch` Rejection Leaves Form Permanently Stuck in `submitting` State

**Files modified:** `app/ui/components/contactform/index.tsx`
**Commit:** a97f565
**Applied fix:** Wrapped the `await fetch(...)` call and the `res.ok` branch in a `try/catch` block. The `catch` branch calls `setStatus('error')`, ensuring a network failure, DNS error, or abort resolves to an error state rather than leaving the form frozen.

---

### CR-03: `onboarding@resend.dev` Is Resend's Shared Sandbox Sender — Emails Will Not Deliver in Production

**Files modified:** `app/api/contact/route.ts`
**Commit:** 9cc3d44
**Applied fix:** Updated `from` address from `onboarding@resend.dev` to `noreply@m-bastos.com`. **Requires human verification:** the domain `m-bastos.com` must be verified in the Resend dashboard before this will deliver. Until verified, emails will be rejected by Resend.

---

### WR-01: `req.json()` and `resend.emails.send()` Are Not Wrapped in try/catch

**Files modified:** `app/api/contact/route.ts`
**Commit:** 9cc3d44
**Applied fix:** Wrapped the entire handler body in a `try/catch` block that returns `NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })` on any thrown exception. This covers both `req.json()` throwing on malformed bodies and `resend.emails.send()` throwing on network failures.

---

### WR-02: No Field Length Limits — Route Accepts Arbitrarily Large Payloads

**Files modified:** `app/api/contact/route.ts`, `app/ui/components/contactform/index.tsx`
**Commit:** 9cc3d44 (server), a97f565 (client)
**Applied fix:** Added server-side length check after presence and format validation: `name.length > 100 || email.length > 254 || subject.length > 200 || message.length > 5000` returns 400. Added matching `maxLength` attributes to all four form inputs: name=100, email=254, subject=200, message=5000.

---

### WR-03: `Resend` Client Instantiated Per Request — Missing Key Silently Passes Validation

**Files modified:** `app/api/contact/route.ts`
**Commit:** 9cc3d44
**Applied fix:** Moved `new Resend(process.env.RESEND_API_KEY)` to module scope so the client is created once at startup rather than on every request. Added a handler-level guard (`if (!process.env.RESEND_API_KEY) return 500`) that fails fast with a controlled response when the key is absent. The guard is inside the handler (rather than a module-level `throw`) to preserve test-suite compatibility — the existing tests mock `resend` but do not set `RESEND_API_KEY`. **Requires human verification:** confirm the guard placement meets the fast-fail requirement for your deployment environment.

---

## Skipped Issues

None — all in-scope findings were fixed.

---

_Fixed: 2026-06-06T07:35:00Z_
_Fixer: Claude (gsd-code-fixer)_
_Iteration: 1_
