# Requirements: Folio

**Defined:** 2026-06-04
**Core Value:** A visitor can quickly understand who Marcelo is, what he's built, and how to reach him.

## v1 Requirements

### Contact Form

- [ ] **CONTACT-01**: Visitor can fill in a contact form with Name, Email, Subject, and Message fields
- [ ] **CONTACT-02**: Submitted form delivers an email to `mail@m-bastos.com` via Resend API
- [ ] **CONTACT-03**: After successful submission, the form is replaced by a success message

### Skills Section

- [x] **SKILLS-01**: Home page displays a Skills section with skills grouped by category as pills
- [x] **SKILLS-02**: Skills data is defined in `app/data/skills.ts` with sensible defaults derived from the existing project/experience stack

### Education Section

- [x] **EDU-01**: Education section is fully implemented using the existing `education.ts` data and education card component
- [x] **EDU-02**: Education section is visible on the home page (uncommented in `page.tsx`)

## v2 Requirements

### Contact

- **CONTACT-V2-01**: Visitor receives a confirmation email after submitting the contact form

### Skills

- **SKILLS-V2-01**: Skills section includes proficiency levels or visual indicators per category

## Out of Scope

| Feature | Reason |
|---------|--------|
| User authentication | Single-owner static portfolio; no multi-user use case |
| CMS / admin dashboard | Content managed in TypeScript data files |
| Blog | Not part of this initiative |
| Certifications section | Exists but already commented out; not in scope for this milestone |
| Real-time form validation beyond HTML5 | Sufficient for portfolio contact volume |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| EDU-01 | Phase 1 | Complete |
| EDU-02 | Phase 1 | Complete |
| SKILLS-01 | Phase 2 | Complete |
| SKILLS-02 | Phase 2 | Complete |
| CONTACT-01 | Phase 3 | Pending |
| CONTACT-02 | Phase 3 | Pending |
| CONTACT-03 | Phase 3 | Pending |

**Coverage:**

- v1 requirements: 7 total
- Mapped to phases: 7
- Unmapped: 0 ✓

---
*Requirements defined: 2026-06-04*
*Last updated: 2026-06-04 after roadmap creation*
