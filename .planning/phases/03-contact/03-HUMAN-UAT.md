---
status: partial
phase: 03-contact
source: [03-VERIFICATION.md]
started: 2026-06-06T01:09:28Z
updated: 2026-06-06T01:09:28Z
---

## Current Test

[awaiting human testing]

## Tests

### 1. End-to-end email delivery
expected: Marcelo receives an email at mail@m-bastos.com with subject '[Folio] {subject} — from {name}', reply-to pointing to the submitter's address, and the inline-styled HTML body showing name/email/subject/message
result: [pending]

### 2. Contact nav active styling on /contact
expected: The Contact link renders with the accent (orange) active style on initial page load; other section links render in their default muted style
result: [pending]

### 3. Sending... button state during submission
expected: Button text changes to 'Sending…' and is disabled (non-clickable) for the duration of the request
result: [pending]

### 4. Success replaces form (end-to-end)
expected: The form disappears entirely after a successful submission; only 'Message sent. I'll get back to you soon.' is shown in its place
result: [pending]

## Summary

total: 4
passed: 0
issues: 0
pending: 4
skipped: 0
blocked: 0

## Gaps
