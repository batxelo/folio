---
phase: 03-contact
reviewed: 2026-06-06T07:28:38Z
depth: standard
files_reviewed: 6
files_reviewed_list:
  - app/api/contact/route.ts
  - app/api/contact/__tests__/route.test.ts
  - app/ui/components/contactform/index.tsx
  - app/ui/components/contactform/contactform.types.ts
  - app/ui/components/index.ts
  - app/contact/page.tsx
findings:
  critical: 3
  warning: 3
  info: 2
  total: 8
status: issues_found
---

# Phase 03: Code Review Report

**Reviewed:** 2026-06-06T07:28:38Z
**Depth:** standard
**Files Reviewed:** 6
**Status:** issues_found

## Summary

The contact feature is structurally sound: honeypot spam guard, server-side presence and format validation, Resend email delivery, and a clean client-side UI with appropriate disabled/loading states. Three critical issues must be fixed before production: unescaped HTML in three of the four user-supplied email fields (HTML injection), an unhandled `fetch` rejection that permanently freezes the form in the submitting state, and the use of Resend's shared sandbox sender (`onboarding@resend.dev`) which silently drops emails for real users. Three warnings address missing try/catch coverage, unbounded payload sizes, and a per-request Resend instantiation that hides missing-key failures.

---

## Critical Issues

### CR-01: HTML Injection via Unsanitized `name`, `email`, and `subject` in Email Template

**File:** `app/api/contact/route.ts:47,53,59,73`

**Issue:** Only `message` is HTML-escaped (line 65: `replace(/</g, '&lt;').replace(/>/g, '&gt;')`). The `name`, `email`, and `subject` fields are interpolated raw into the HTML email body. An attacker can inject arbitrary HTML into the outbound email — for example, a `name` of `</p><img src=x onerror=alert(1)><p>` will execute in HTML-capable mail clients. `name` also appears unescaped in the footer paragraph (line 73). Additionally, the existing `message` escape misses `&`, which causes double-encoding edge cases (`&amp;lt;` instead of `&lt;`).

**Fix:** Extract a reusable helper and apply it to all user fields:

```typescript
function escapeHtml(str: string): string {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Before building the HTML template:
const safeName    = escapeHtml(name);
const safeEmail   = escapeHtml(email);
const safeSubject = escapeHtml(subject);
const safeMessage = escapeHtml(message);

// Use safe* variables throughout the template string.
```

---

### CR-02: Unhandled `fetch` Rejection Leaves Form Permanently Stuck in `submitting` State

**File:** `app/ui/components/contactform/index.tsx:17-27`

**Issue:** `handleSubmit` calls `await fetch(...)` without a `try/catch`. `fetch` throws a `TypeError` on network failure, DNS error, or request abort — it does not return a non-ok Response in these cases. When the throw occurs, `setStatus('error')` is never called, the status remains `'submitting'` forever, the button stays disabled, and the user has no recovery path without refreshing the page.

**Fix:**

```tsx
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    try {
        const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, subject, message, website }),
        });
        if (res.ok) {
            setStatus('success');
        } else {
            setStatus('error');
        }
    } catch {
        setStatus('error');
    }
};
```

---

### CR-03: `onboarding@resend.dev` Is Resend's Shared Sandbox Sender — Emails Will Not Deliver in Production

**File:** `app/api/contact/route.ts:23`

**Issue:** `from: 'Folio Contact <onboarding@resend.dev>'` uses Resend's built-in sandbox address. This address functions only when the recipient is the email address registered on the Resend account, and only during development/testing. In a production Resend account without this special condition, emails from this sender are silently dropped or rejected by Resend. Real contact form submissions will disappear with no error returned to the caller.

**Fix:** Register a verified sender domain in Resend (e.g. `noreply@m-bastos.com`) and update the `from` field:

```typescript
from: 'Folio Contact <noreply@m-bastos.com>',
```

Until the domain is verified in Resend, this is a known production blocker.

---

## Warnings

### WR-01: `req.json()` and `resend.emails.send()` Are Not Wrapped in try/catch

**File:** `app/api/contact/route.ts:4-88`

**Issue:** `await req.json()` throws a `SyntaxError` when the request body is malformed JSON (empty body, truncated payload, wrong Content-Type). `await resend.emails.send()` can throw a network-level exception rather than returning an error object. Neither call is wrapped in try/catch. Both unhandled rejections surface as a 500 with Next.js's default error page rather than a controlled JSON response, and they may expose stack traces in development mode.

**Fix:** Wrap the full handler body:

```typescript
export async function POST(req: Request) {
    try {
        // ... all existing logic ...
    } catch {
        return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
    }
}
```

Alternatively, add a targeted catch around `req.json()` to return a 400 for malformed bodies and a separate catch around `resend.emails.send()` for network errors.

---

### WR-02: No Field Length Limits — Route Accepts Arbitrarily Large Payloads

**File:** `app/api/contact/route.ts:6,12` / `app/ui/components/contactform/index.tsx:53-96`

**Issue:** All four fields are validated only for presence and email format. There is no upper-bound length check. A malicious caller can POST a multi-megabyte `message`, causing large heap allocations on the serverless function and potentially triggering Resend API size limits. The email subject line (line 26) also embeds `subject` and `name` without length capping, which can produce an extremely long email header. Neither the server nor the form inputs enforce any maximum.

**Fix:** Add server-side length validation after the presence check:

```typescript
if (name.length > 100 || email.length > 254 || subject.length > 200 || message.length > 5000) {
    return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
}
```

And add `maxLength` to each form control client-side:

```tsx
<input id="name"    ... maxLength={100} />
<input id="email"   ... maxLength={254} />
<input id="subject" ... maxLength={200} />
<textarea id="message" ... maxLength={5000} />
```

---

### WR-03: `Resend` Client Instantiated Per Request — Missing Key Silently Passes Validation

**File:** `app/api/contact/route.ts:5`

**Issue:** `new Resend(process.env.RESEND_API_KEY)` is called on every POST request. If `RESEND_API_KEY` is absent from the environment, the client is instantiated with `undefined` as the key and the handler proceeds through all validation steps before failing at the `send()` call — returning a generic 500. There is no early check that fails fast and clearly when the key is missing. There is also no test covering the missing-key scenario.

**Fix:** Instantiate outside the handler and guard at module load time:

```typescript
const apiKey = process.env.RESEND_API_KEY;
if (!apiKey) throw new Error('RESEND_API_KEY is not set');
const resend = new Resend(apiKey);

export async function POST(req: Request) { ... }
```

---

## Info

### IN-01: Test Suite Has No Coverage for `req.json()` Throwing (Malformed Body Path)

**File:** `app/api/contact/__tests__/route.test.ts`

**Issue:** The `makeRequest` helper always returns a resolved Promise, so the test suite cannot exercise the code path where `req.json()` rejects. If WR-01 is fixed with a try/catch around `req.json()`, this branch will remain untested. The error path that protects against malformed payloads should have a test.

**Fix:** Add a test case where `json()` rejects:

```typescript
it('returns 400 when body is not valid JSON', async () => {
    const req = {
        json: () => Promise.reject(new SyntaxError('Unexpected token')),
    } as unknown as Request;

    const res = asResponse(await POST(req));

    expect(res.status).toBe(400);
    expect(mockSend).not.toHaveBeenCalled();
});
```

---

### IN-02: `contactformProps` Empty Interface Requires ESLint Suppression Comment

**File:** `app/ui/components/contactform/contactform.types.ts:1-5`

**Issue:** The file exists to satisfy the project convention of co-locating a `.types.ts` with every component, but the interface is empty and requires an `eslint-disable-next-line @typescript-eslint/no-empty-object-type` comment to compile cleanly. The `FC<contactformProps>` annotation provides no type safety beyond plain `FC`.

**Fix (option A — preferred):** Remove the types file and simplify the component signature to `const ContactForm: FC = () => { ... }`.

**Fix (option B — keep convention):** Replace the empty interface with a type alias that does not trigger the rule:

```typescript
// ContactForm takes no external props — all state is internal
export type contactformProps = Record<never, never>;
```

---

_Reviewed: 2026-06-06T07:28:38Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: standard_
