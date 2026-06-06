# Roadmap: Folio

## Overview

Three focused phases add the remaining portfolio sections and contact capability. Education and Skills complete the content story of the home page; the Contact phase wires up a functional form with email delivery — turning the site from a showcase into an interactive professional presence.

## Phases

**Phase Numbering:**

- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Education** - Wire up the existing education data and card component into a visible section (completed 2026-06-04)
- [x] **Phase 2: Skills** - Create skills data and build the SkillsSection component with category groupings (completed 2026-06-04)
- [x] **Phase 3: Contact** - Build the contact form UI and server-side email delivery via Resend (completed 2026-06-06)

## Phase Details

### Phase 1: Education

**Goal**: The Education section is fully implemented and visible to visitors on the home page
**Mode:** mvp
**Depends on**: Nothing (first phase)
**Requirements**: EDU-01, EDU-02
**Success Criteria** (what must be TRUE):

  1. Visitor scrolling the home page sees an Education section between other content sections
  2. Each education entry renders with the correct card component showing institution, degree, and dates
  3. The education data from `app/data/education.ts` is the source of what appears on screen

**Plans**: 1 plan
Plans:

- [x] 01-01-PLAN.md — Implement EducationCard + EducationSection and render the section on the home page (walking skeleton)

**UI hint**: yes

### Phase 2: Skills

**Goal**: Visitors can see Marcelo's skills grouped by category as pills on the home page
**Mode:** mvp
**Depends on**: Phase 1
**Requirements**: SKILLS-01, SKILLS-02
**Success Criteria** (what must be TRUE):

  1. Visitor scrolling the home page sees a Skills section
  2. Skills are organized into named categories (e.g., Languages, Frameworks, Tools)
  3. Each skill within a category renders as a pill using the existing skill pill component
  4. Skills data in `app/data/skills.ts` reflects the tech stack visible across projects and experience

**Plans**: 1 plan
Plans:

- [x] 02-01-PLAN.md — Add skillCategoryProps type + skills data, build SkillCategory and SkillsSection, wire barrels and render on the home page

**UI hint**: yes

### Phase 3: Contact

**Goal**: Visitors can send Marcelo a message from the contact page and he receives it by email
**Mode:** mvp
**Depends on**: Phase 2
**Requirements**: CONTACT-01, CONTACT-02, CONTACT-03
**Success Criteria** (what must be TRUE):

  1. Visitor navigates to `/contact` and sees a form with Name, Email, Subject, and Message fields
  2. Visitor submits the form and Marcelo receives an email at `mail@m-bastos.com` with the submission details
  3. After a successful submission, the form is replaced by a confirmation message visible to the visitor
  4. The API key is never exposed to the client — submission uses a Next.js Route Handler

**Plans**: 3 plans
Plans:

- [x] 03-01-PLAN.md — Install Resend SDK + build the validated POST /api/contact Route Handler (honeypot, replyTo, email delivery)
- [x] 03-02-PLAN.md — Uncomment the Contact sidebar nav entry and add usePathname-based active state
- [x] 03-03-PLAN.md — Build the ContactForm client component, wire the barrel export, and rebuild the /contact page

**UI hint**: yes

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Education | 1/1 | Complete    | 2026-06-04 |
| 2. Skills | 1/1 | Complete    | 2026-06-05 |
| 3. Contact | 3/3 | Complete   | 2026-06-06 |
