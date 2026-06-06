---
phase: 03
status: has-findings
depth: standard
reviewed_at: 2026-06-06T00:00:00Z
files_reviewed: 9
files_reviewed_list:
  - app/api/contact/route.ts
  - app/api/contact/__tests__/route.test.ts
  - app/ui/layout/sidebar/index.tsx
  - app/ui/components/contactform/index.tsx
  - app/ui/components/contactform/contactform.types.ts
  - app/ui/components/index.ts
  - app/contact/page.tsx
  - jest.config.js
  - global.d.ts
findings:
  critical: 3
  warning: 3
  info: 3
  total: 9
---

# Code Review — Phase 03: contact

## Summary

The contact feature is structurally sound but ships with three critical issues that must be fixed before production: unescaped HTML in email fields (HTML injection), an unhandled `fetch` rejection that leaves the form stuck in `submitting` state on network failure, and the use of Resend's shared sandbox sender address (`onboarding@resend.dev`) which will silently fail for real users.

## Findings

### Critical

---

**[CRITICAL] app/api/contact/route.ts:47,53,59,73 — HTML injection in email body (`name`, `email`, `subject`)**

Only `message` is HTML-escaped (lines 65). The `name`, `email`, `subject`, and the footer `name` interpolation on line 73 are embedded raw into the HTML email body. An attacker can inject arbitrary HTML/CSS into the email rendered in the recipient's email client. For example, `name = '<img src=x onerror=alert(1)>'` would execute in HTML-capable mail clients. While this email is sent only to the site owner, it is still an injection vulnerability in owned infrastructure.

Suggestion: Apply the same `.replace(/</g, '&lt;').replace(/>/g, '&gt;')` escaping (or extract a helper) to `name`, `email`, `subject`, and the footer `name` before interpolating them into the HTML template:

```typescript
function escapeHtml(str: string): string {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
// then in the template:
// ${escapeHtml(name)}, ${escapeHtml(email)}, ${escapeHtml(subject)}
```

Note: the existing escape on `message` only covers `<` and `>` and misses `&` — a `&amp;` double-encoding edge case. A complete helper should cover `&` first.

---

**[CRITICAL] app/ui/components/contactform/index.tsx:17-27 — Unhandled `fetch` rejection leaves form permanently stuck in `submitting`**

`handleSubmit` calls `await fetch(...)` without a `try/catch`. `fetch` rejects (throws a `TypeError`) on network failure, DNS error, or request abort — it does not return a non-ok Response. When this happens, the `Promise` rejection propagates unhandled, `setStatus('error')` is never called, and the form remains in the `'submitting'` state forever. The submit button stays disabled and the user has no recovery path.

Suggestion: Wrap the fetch call in try/catch:

```typescript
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

**[CRITICAL] app/api/contact/route.ts:23 — `onboarding@resend.dev` is Resend's shared test sender; emails will not deliver in production**

`from: 'Folio Contact <onboarding@resend.dev>'` uses Resend's sandbox address. This address works only when sending to the email address registered on the Resend account, and only during testing. In a production Resend account without this special case being met, emails sent from this address are silently dropped or rejected. Real contact form submissions will disappear with no error.

Suggestion: Register a verified sender domain in Resend (e.g. `noreply@m-bastos.com`) and update the `from` field. Until the domain is verified, the current address should be treated as a known production blocker.

---

### Warning

---

**[WARNING] app/api/contact/route.ts:4-88 — No `try/catch` around `req.json()` or `resend.emails.send()`**

`await req.json()` throws a `SyntaxError` when the request body is malformed JSON. `await resend.emails.send()` can throw a network-level exception (not return an error object). Neither is wrapped in a `try/catch`. Both unhandled rejections surface as a 500 with Next.js's default error page rather than a controlled JSON response, and they expose a stack trace in development mode.

Suggestion: Wrap the entire handler body in try/catch:

```typescript
export async function POST(req: Request) {
    try {
        // ... all existing logic ...
    } catch {
        return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
    }
}
```

---

**[WARNING] app/api/contact/route.ts:6,12 — No field length limits; route accepts arbitrarily large payloads**

All four fields (`name`, `email`, `subject`, `message`) are validated only for presence and email format. There is no upper-bound length check. A malicious caller can POST a `message` of several megabytes, causing large heap allocations, inflating email payload size, and potentially triggering Resend API limits. The email subject line (line 26) also embeds `subject` and `name` without length capping, which can result in an extremely long email header.

Suggestion: Add length validation after the presence check:

```typescript
if (name.length > 100 || email.length > 254 || subject.length > 200 || message.length > 5000) {
    return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
}
```

---

**[WARNING] app/api/contact/route.ts:5 — `Resend` client instantiated inside the handler on every request**

`new Resend(process.env.RESEND_API_KEY)` is called on every POST. This is inefficient and, more importantly, means that if `RESEND_API_KEY` is absent from the environment, the handler silently instantiates a client with `undefined` as the key and only fails at the `send()` call — returning a generic 500 instead of failing fast. The missing-key condition is also not tested.

Suggestion: Instantiate outside the handler and add a startup guard:

```typescript
const apiKey = process.env.RESEND_API_KEY;
if (!apiKey) throw new Error('RESEND_API_KEY is not set');
const resend = new Resend(apiKey);

export async function POST(req: Request) { ... }
```

---

### Info

---

**[INFO] app/ui/layout/sidebar/index.tsx:62 — Typo in `ariaLabel` for GitHub social card**

`ariaLabel: 'Gihub (opens in a new tab)'` — "Gihub" is missing the "t". This is surfaced as an `aria-label` attribute on the rendered link, which screen readers will announce incorrectly.

Suggestion: Change to `'GitHub (opens in a new tab)'`.

---

**[INFO] app/api/contact/__tests__/route.test.ts — No test coverage for `req.json()` throwing (malformed body)**

The test suite covers honeypot, field validation, success, and Resend error, but not the case where `req.json()` throws a `SyntaxError`. If a try/catch is added to the handler (per the Warning above), this path should be tested.

Suggestion: Add a test case where `makeRequest` returns a `json` function that rejects, and assert the handler returns 500 with a generic message.

---

**[INFO] app/ui/components/contactform/contactform.types.ts:1-2 — ESLint suppress comment for empty interface is a convention smell**

The `// eslint-disable-next-line @typescript-eslint/no-empty-object-type` comment is required only because the interface is empty. The project convention of requiring a `.types.ts` file for every component is sound, but for a props-less component the idiomatic solution is to not type `FC<contactformProps>` at all, or use `FC` without a type argument.

Suggestion: Either remove the `FC<contactformProps>` annotation (use plain `FC` or no annotation) and delete the types file, or accept the disable comment as a known convention tradeoff. Both are valid given the project's explicit convention note in the file.

---

## Verdict

Review findings before merging. The three Critical issues (HTML injection, unhandled fetch rejection, and sandbox sender address) must be fixed before the contact form is shipped to production.
