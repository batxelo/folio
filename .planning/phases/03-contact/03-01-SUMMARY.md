---
phase: 03-contact
plan: "01"
subsystem: api
tags: [api, email, resend, route-handler, tdd, security]
dependency_graph:
  requires: []
  provides: [POST /api/contact, resend-email-delivery]
  affects: [app/api/contact/route.ts, package.json]
tech_stack:
  added: [resend@^6.12.4, jest@^30.4.2, ts-jest, jest-environment-jsdom]
  patterns: [next-route-handler, server-side-email, honeypot-spam-mitigation, tdd-red-green]
key_files:
  created:
    - app/api/contact/route.ts
    - app/api/contact/__tests__/route.test.ts
    - .env.example
    - jest.config.js
    - global.d.ts
  modified:
    - package.json
    - package-lock.json
decisions:
  - "Sender is onboarding@resend.dev (Resend test sender); user must swap to a verified domain sender after configuring a domain in Resend Dashboard"
  - "No try/catch — follows codebase convention; error detected via destructured { error } from resend.emails.send"
  - "SVG type declarations added via global.d.ts to fix pre-existing tsc errors in sidebar (not in plan scope but required for tsc --noEmit to pass)"
  - "jest + ts-jest added as dev dependencies to support TDD requirement; no test framework existed previously"
metrics:
  duration: "349s"
  completed: "2026-06-06"
  tasks_completed: 2
  files_created: 5
  files_modified: 2
---

# Phase 3 Plan 1: Resend API Route Handler Summary

Server-side POST /api/contact Route Handler with Resend email delivery, honeypot spam mitigation, full validation, and TDD-verified behavior.

## What Was Built

A Next.js App Router Route Handler at `app/api/contact/route.ts` that:
- Validates all four required fields (name, email, subject, message) with email-regex check
- Short-circuits on honeypot `website` field (silently returns 200, no email sent)
- Sends to `mail@m-bastos.com` via Resend with `replyTo` set to the submitter's email
- Uses subject format `[Folio] {subject} — from {name}` per D-10
- Returns generic error messages only — no internal details or recipient address leaked
- API key (`RESEND_API_KEY`) read only server-side, never sent to client

## Tasks

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | Install Resend SDK and document env var | 17381bd | package.json, package-lock.json, .env.example |
| 2 (RED) | Failing tests for route handler | 539d28a | app/api/contact/__tests__/route.test.ts, jest.config.js |
| 2 (GREEN) | Implement POST route handler | c437ddc | app/api/contact/route.ts, global.d.ts |

## Sender Configuration

The `from` field uses `'Folio Contact <onboarding@resend.dev>'` — Resend's onboarding test sender. This allows testing without a verified domain.

**Action required before production:** Set `RESEND_API_KEY` on Vercel (Project Settings -> Environment Variables) and optionally replace the `from` sender with a verified domain address (e.g., `contact@m-bastos.com`) after verifying a domain in the Resend Dashboard -> Domains.

## TDD Gate Compliance

- RED gate: commit `539d28a` — `test(03-01)` with 11 failing tests (module not found)
- GREEN gate: commit `c437ddc` — `feat(03-01)` with all 11 tests passing
- REFACTOR: not required (implementation was clean on first pass)

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Fixed pre-existing TypeScript SVG import errors**
- **Found during:** Task 2 GREEN (running `npx tsc --noEmit`)
- **Issue:** `app/ui/layout/sidebar/index.tsx` imported `github.svg` and `kaggle.svg` without type declarations, causing 2 TS2307 errors that blocked `tsc --noEmit` from passing
- **Fix:** Created `global.d.ts` with `declare module '*.svg'` type declaration
- **Files modified:** global.d.ts (new)
- **Commit:** c437ddc (included in GREEN commit)

**2. [Rule 1 - Bug] Fixed test file type assertion incompatibility**
- **Found during:** Task 2 GREEN (first tsc check of test file)
- **Issue:** Test file used direct `as { body: ... }` casts on `NextResponse` return type which TypeScript rejected (TS2352). This happened because the mock returns a plain `{ body, status }` object but TypeScript inferred the real `NextResponse` type.
- **Fix:** Added `MockResponse` interface and `asResponse()` helper to cast through `unknown`
- **Files modified:** app/api/contact/__tests__/route.test.ts
- **Commit:** c437ddc (included in GREEN commit)

**3. [Rule 3 - Blocking] Installed jest test infrastructure**
- **Found during:** Task 2 (TDD requirement with no existing test framework)
- **Issue:** Plan required `tdd="true"` but no test framework existed in the project
- **Fix:** Installed jest, ts-jest, jest-environment-jsdom, @types/jest as devDependencies; created jest.config.js
- **Files modified:** package.json, package-lock.json, jest.config.js (new)
- **Commit:** 539d28a (included in RED commit)

## Known Stubs

None — the route handler is fully implemented. The `onboarding@resend.dev` sender is a Resend-provided test sender, not a stub. It works immediately without domain verification.

## Threat Surface Scan

No new threat surface introduced beyond what is already in the plan's threat model. The route handler at `app/api/contact/route.ts` is exactly the boundary described in T-03-01 through T-03-05.

## Self-Check: PASSED

All 5 created files verified present on disk. All 3 task commits verified in git log.
