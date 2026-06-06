# Phase 3: Contact - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-06-06
**Phase:** 3-Contact
**Areas discussed:** Page layout, Submission feedback, Email appearance, Success message, Spam mitigation (raised during Success message area)

---

## Page Layout

| Option | Description | Selected |
|--------|-------------|----------|
| With sidebar | Reuses existing Sidebar component — consistent feel, less code | ✓ (Claude's call) |
| Standalone centered | Clean, focused contact page — new layout needed | |
| You decide | Defer to Claude | ✓ (user selected) |

**User's choice:** "You decide" — Claude chose sidebar for consistency and zero new layout code.

---

| Option | Description | Selected |
|--------|-------------|----------|
| Heading + short intro | e.g. 'Get in touch' + 1-sentence context | ✓ |
| Heading only | Just a title, no surrounding text | |
| Form only, no heading | Straight to fields | |

**User's choice:** Heading + short intro.

---

| Option | Description | Selected |
|--------|-------------|----------|
| Leave nav as-is | Sidebar nav stays: About, Experience, Projects only | |
| Add Contact to sidebar nav | Adds 'Contact' as a nav link | ✓ |

**User's choice:** Add Contact to sidebar nav.
**Notes:** The entry `{ path: '/contact', title: 'Contact'}` is already in sidebar/index.tsx at line 51, commented out — just uncomment.

---

| Option | Description | Selected |
|--------|-------------|----------|
| Plain link, active on /contact route | Highlights when on /contact; no scroll tracking | ✓ |
| You decide | Defer to Claude | |

**User's choice:** Plain link, active on /contact route.

---

## Submission Feedback

| Option | Description | Selected |
|--------|-------------|----------|
| Disabled button + 'Sending…' text | Simple, no spinner | ✓ |
| Disabled button + spinner icon | More polished, slightly more code | |
| You decide | Defer to Claude | |

**User's choice:** Disabled button + "Sending…" text.

---

| Option | Description | Selected |
|--------|-------------|----------|
| Inline error below form | Error below form, form stays filled for retry | ✓ (modified) |
| Error replaces form | Error takes over form area, no retry without refresh | |
| You decide | Defer to Claude | |

**User's choice:** Inline error below form.
**Notes:** User specified "without allowing to reach me directly" — error message is "Something went wrong. Please try again." with no email address fallback.

---

| Option | Description | Selected |
|--------|-------------|----------|
| All fields required | Name, Email, Subject, Message all required | ✓ |
| Subject is optional | Subject optional, rest required | |
| You decide | Defer to Claude | |

**User's choice:** All fields required.

---

| Option | Description | Selected |
|--------|-------------|----------|
| Both client (HTML5) + server validation | Route Handler validates presence and email format | ✓ |
| Client-side only | Trust browser's HTML5 validation | |

**User's choice:** Both client + server validation.

---

## Email Appearance

| Option | Description | Selected |
|--------|-------------|----------|
| [Folio] {subject} — from {name} | Tagged subject for easy filtering | ✓ |
| Contact form: {subject} | Simpler, no sender name | |
| You decide | Defer to Claude | |

**User's choice:** `[Folio] {subject} — from {name}`.

---

| Option | Description | Selected |
|--------|-------------|----------|
| Plain text | Simple, works universally | |
| Simple HTML email | Basic HTML formatting | |
| You decide | Defer to Claude | |

**User's choice (free text):** "html that matches the portfolio design" — clarified to light HTML email with hardcoded accent color since email clients can't use CSS custom properties.

---

| Option | Description | Selected |
|--------|-------------|----------|
| Light email, accent color hardcoded | White/light bg, #f97316 accent for labels/headers | ✓ |
| Minimal branded header + plain body | Small branded header, plain text body | |
| You decide | Defer to Claude | |

**User's choice:** Light email, accent color hardcoded (#f97316 from globals.css).

---

| Option | Description | Selected |
|--------|-------------|----------|
| Yes, set reply-to to sender's email | Reply from inbox goes to visitor | ✓ |
| No reply-to | Reply goes to Resend sending address | |

**User's choice:** Yes, set reply-to.

---

## Success Message

| Option | Description | Selected |
|--------|-------------|----------|
| You decide | Defer to Claude for wording | ✓ |
| Custom text | User writes specific wording | |

**User's choice:** "You decide" — Claude writes something warm and brief.

---

| Option | Description | Selected |
|--------|-------------|----------|
| Just the message | Clean, sidebar nav still visible | ✓ |
| Add 'Back to home' link | Explicit navigation CTA | |
| You decide | Defer to Claude | |

**User's choice:** Just the message, no extra CTA.

---

## Spam Mitigation (raised during Success message area)

**User raised:** "mitigate spam and email bots" — added as an additional area.

| Option | Description | Selected |
|--------|-------------|----------|
| Honeypot field | Hidden input bots fill; silently reject if filled | ✓ (final) |
| Rate limiting on Route Handler | Per-IP limiting requires external store (Vercel KV/Upstash) | |
| reCAPTCHA v3 | Google invisible CAPTCHA | |
| Honeypot + rate limiting | Both approaches | (initial choice) |

**User's choice:** Initially "Honeypot + rate limiting" — after learning rate limiting on serverless requires Upstash/Vercel KV, downscoped to **honeypot only** as sufficient for a portfolio.

---

## Claude's Discretion

- **Page layout (sidebar vs. standalone):** Sidebar — reuses existing component, zero new layout code, consistent portfolio feel.
- **Success message text:** Brief and warm, e.g., "Message sent. I'll get back to you soon."

## Deferred Ideas

None — discussion stayed within phase scope.
