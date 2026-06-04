# Codebase Concerns

**Analysis Date:** 2026-06-04

## Tech Debt

**Incomplete Component Implementations:**
- Issue: `EducationSection` is a stub component (`app/ui/components/sections/education/index.tsx`) containing only placeholder JSX "EducationSection", yet it's exported and conditionally imported in `page.tsx`. This creates maintenance confusion.
- Files: `app/ui/components/sections/education/index.tsx`, `app/page.tsx` (line 16 - commented out)
- Impact: Component tree includes non-functional code; increases cognitive load when navigating the codebase. If uncommented, renders only text stub.
- Fix approach: Either complete the EducationSection implementation with proper data mapping (similar to `CertificationsSection`), or remove the component entirely and delete its directory.

**Commented-out Sections in Main Page:**
- Issue: Two major sections are commented out in `page.tsx`: `CertificationsSection` (line 14) and `EducationSection` (line 16). Additionally, navigation links for these sections are commented out in sidebar (`app/ui/layout/sidebar/index.tsx` lines 48-50).
- Files: `app/page.tsx`, `app/ui/layout/sidebar/index.tsx`
- Impact: Dead code clutters the codebase; unclear if these features are planned, deprioritized, or abandoned. Version control history shows intent, but comments don't explain the decision.
- Fix approach: Either implement and uncomment these sections, or remove them entirely. If deprioritized, document this decision in a git commit message or README.

**Commented-out Projects in Project Data:**
- Issue: Multiple project entries are commented out in `app/data/projects.ts` (lines 4-16): SWEG (Blazor), Gaminho Chamaleon, and condomini project.
- Files: `app/data/projects.ts`
- Impact: Dead code increases file size; future maintainers can't determine if these are deprecated, planned for future display, or simply discarded.
- Fix approach: Remove commented lines or create a separate `archived_projects.ts` or move to git history if this is exploratory code.

**Contact Page Stub:**
- Issue: `ContactPage` component (`app/contact/page.tsx`) is a non-functional stub rendering only "ContactPage" text.
- Files: `app/contact/page.tsx`
- Impact: Page is inaccessible but present in routing. No navigation links reference it (commented out), so currently unreachable. Creates confusion about whether contact functionality is planned.
- Fix approach: Either implement contact functionality (form submission, email handling) or remove the page entirely.

## Known Issues & Bugs

**Archive Page Environment Variable Fallback:**
- Issue: `archive/page.tsx` line 14 uses `process.env.NAME` with empty string fallback: `const name = process.env.NAME ?? ""`
- Symptoms: The name displayed in the back link on archive page will be empty unless `NAME` env var is explicitly set. No warning or error is raised.
- Files: `app/archive/page.tsx` (line 14)
- Trigger: Visiting `/archive` without `NAME` environment variable set
- Workaround: Set `NAME` environment variable in `.env.local` or deployment config. Currently, back link shows empty string or requires hardcoding.
- Impact: Poor UX; archive page back link shows "< " with no name, breaking the UI pattern.

**Key Mapping Anti-pattern in XpCard:**
- Issue: In `app/ui/components/cards/experience/index.tsx` line 31, the `skills` array mapping uses `title` as the key instead of a unique identifier: `<TechPill key={title} title={item} />`
- Symptoms: If multiple skills are rendered, React will warn about duplicate keys. DOM updates may be inefficient if skills array order changes.
- Files: `app/ui/components/cards/experience/index.tsx` (line 31)
- Trigger: When an experience entry has multiple skills in the `skills` array
- Fix approach: Use `key={item}` or, better, generate a unique key like `key={`${title}-${item}`}`

**Missing `resume.pdf` Asset:**
- Issue: `ExperienceSection` links to `/resume.pdf` (`app/ui/components/sections/experience/index.tsx` line 31), but this file is not present in the `public/` directory.
- Symptoms: Clicking "View Résumé" link returns 404
- Files: `app/ui/components/sections/experience/index.tsx` (line 31), missing `public/resume.pdf`
- Impact: User cannot access resume; link is broken.
- Fix approach: Create or add `resume.pdf` to `public/` directory

**Typo in Type Definition:**
- Issue: `educationProps` interface (`app/ui/components/cards/education/education.types.ts` line 3) uses `instituiton` instead of `institution`
- Files: `app/ui/components/cards/education/education.types.ts`
- Impact: Type prop name is inconsistent and misspelled; makes code harder to follow and document
- Fix approach: Rename to `institution` and update any components using this type (currently none in use)

**Typo in CertificationsSection:**
- Issue: `CertificationsSection` (`app/ui/components/sections/certifications/index.tsx` line 13) passes prop `instituition` to `CertificationCard`, which matches the misspelled type prop in `certification.types.ts` line 3. However, the actual data file (`app/data/certifications.ts` line 3) uses the same misspelled prop name.
- Files: `app/data/certifications.ts`, `app/ui/components/sections/certifications/index.tsx`, `app/ui/components/cards/certification/certification.types.ts`
- Impact: Consistent misspelling across data and types means it works, but is unprofessional and hard to maintain
- Fix approach: Standardize on `institution` across data files, types, and component props

**Empty Body Fields in Data:**
- Issue: Multiple experience entries in `app/data/experience.ts` have empty `body` strings (lines 8, 20), and projects in `app/data/projects.ts` also have empty `body` fields
- Files: `app/data/experience.ts`, `app/data/projects.ts`
- Impact: Components render but show no description text; incomplete portfolio data
- Fix approach: Either populate body descriptions or remove the field from rendering if intentional

## Security Considerations

**Email Exposure:**
- Risk: The user's email is present in `.claude/` directory context (stored as private instruction context). However, the email `mail@m-bastos.com` is not exposed in the actual codebase itself, though it could be added to a contact form or footer without proper validation.
- Files: Not currently in codebase, but `app/contact/page.tsx` is a stub
- Current mitigation: No email is currently rendered; contact page is not implemented
- Recommendations: If implementing contact form, use server-side form submission with rate limiting and CSRF protection. Never expose email in client-side code without obfuscation.

**Missing Content Security Policy:**
- Risk: No CSP headers are configured. The application loads external assets (fonts from Google Fonts, images) and embeds external links without explicit CSP.
- Files: `next.config.ts` (empty config), `app/layout.tsx`
- Current mitigation: Next.js provides some defaults, but no explicit policy is defined
- Recommendations: Add CSP headers in `next.config.ts` to restrict resource loading and prevent XSS attacks

**Unused Environment Variables:**
- Risk: `NAME` env var in `archive/page.tsx` (line 14) is used but never defined. If this is intended for sensitive data, it's a sign of incomplete configuration management.
- Files: `app/archive/page.tsx`
- Recommendations: Document all required env vars in a `.env.example` file or README

## Performance Bottlenecks

**Sidebar Intersection Observer Without Cleanup:**
- Problem: In `app/ui/layout/sidebar/index.tsx` lines 17-40, the `useEffect` sets up an IntersectionObserver to track active section, but the cleanup function only disconnects the observer without removing event listeners if any exist. If sidebar is remounted, multiple observers could be created.
- Files: `app/ui/layout/sidebar/index.tsx`
- Cause: Component is marked `"use client"` (line 1) and runs in browser; observer is re-created on every mount if state dependencies aren't properly managed
- Improvement path: Ensure observer cleanup is thorough; consider memoizing sections query to avoid recalculating DOM on every render

**No Image Optimization in ProjectCard:**
- Problem: `ProjectCard` uses Next.js `Image` component (`app/ui/components/cards/project/index.tsx` line 16) but no `width`, `height`, or `priority` props are specified.
- Files: `app/ui/components/cards/project/index.tsx`
- Cause: Missing required props mean images may not load optimally or could cause Cumulative Layout Shift (CLS)
- Improvement path: Add `width`, `height`, and consider `priority={false}` for below-the-fold images

**Static Content Not Optimized for Prerendering:**
- Problem: All content is static (projects, experience, certifications, education) but no static generation hints or sitemaps leverage this
- Files: `app/page.tsx`, `app/archive/page.tsx`, `app/sitemap.ts`
- Cause: Could benefit from more aggressive caching or CDN configuration
- Improvement path: Verify `next build` generates static pages; consider adding `revalidate` hints if ISR is needed

## Fragile Areas

**Hardcoded Links in AboutSection:**
- Files: `app/ui/components/sections/about/index.tsx`
- Why fragile: Company URLs and employer names are hardcoded as constants (lines 5-10). If URLs change or companies rebrand, multiple locations need updates. No data-driven approach.
- Safe modification: Extract these to `app/data/` as a structured object, similar to projects and experience. Then import and map in component.
- Test coverage: Currently no tests; component relies on manual verification of links

**Navigation Link Synchronization:**
- Files: `app/page.tsx`, `app/ui/layout/sidebar/index.tsx`, `app/ui/components/sections/` (about, experience, projects)
- Why fragile: Navigation links in sidebar (`sidebar.types.ts` navlinkList) must manually sync with section IDs in components. If a section is added/removed, both places need updates.
- Safe modification: Generate nav links from section data rather than hardcoding. Or use a shared config object for section IDs.
- Test coverage: No integration tests verifying all nav links have corresponding sections

**Data Structure Inconsistencies:**
- Files: `app/data/` (experience.ts, certifications.ts, projects.ts, education.ts)
- Why fragile: Each data file exports a different shape. Types are defined in separate component files rather than a central schema. Makes it hard to add validators or generate UI generically.
- Safe modification: Create a central `app/data/types.ts` or `app/data/schema.ts` with unified type definitions. Use Zod or TypeScript validators to ensure data integrity at runtime.
- Test coverage: No validation; runtime errors if data is malformed

## Scaling Limits

**Static Portfolio Limits:**
- Current capacity: Hard-coded arrays support ~10-20 projects, experiences, certifications without performance degradation
- Limit: No pagination or infinite scroll. Archive page renders all projects in a table; if projects grow to 100+, page may become slow
- Scaling path: Add pagination to archive page; implement filtering (by year, tech, company); consider moving data to a database with server-side rendering if portfolio grows significantly

**No Analytics or Tracking Beyond Vercel Analytics:**
- Current: `app/layout.tsx` imports Vercel Analytics (line 4) but no custom tracking events
- Limit: Cannot track user interactions, popular projects, or engagement metrics
- Scaling path: Add event tracking library (Posthog, Mixpanel) if insights are needed; currently acceptable for a portfolio

## Dependencies at Risk

**Tailwind CSS v4 (Experimental):**
- Risk: `tailwindcss` ^4 is relatively new. Breaking changes between minor versions are possible.
- Impact: Styling could break on upgrade; custom Tailwind config may need adjustment
- Migration plan: Monitor Tailwind release notes; test on new major versions in a branch before merging

**Next.js 15.5.15 (Rapid Release Cycle):**
- Risk: Next.js releases frequently; staying on patch versions helps stability but security updates may lag
- Impact: App Router features may be deprecated or refactored; server/client boundary may change
- Migration plan: Schedule quarterly dependency updates; test against next major version before deploying

## Missing Critical Features

**Resume File:**
- Problem: Experience section links to `/resume.pdf` which doesn't exist
- Blocks: Users cannot download resume; incomplete portfolio functionality

**Contact Functionality:**
- Problem: Contact page route exists but is a stub; no way for visitors to contact portfolio owner
- Blocks: Portfolio cannot be used for outreach or job inquiries

**Certifications Display Inconsistency:**
- Problem: Certifications section is implemented and functional but commented out in main page. Education section is stubbed out. Creates appearance of incomplete feature set.
- Blocks: Visitors cannot see credentials unless manually navigating to uncommented code

## Test Coverage Gaps

**No Tests at All:**
- What's not tested: Entire codebase has zero test files (no `.test.ts`, `.spec.tsx` files found)
- Files: All files in `app/`
- Risk: High; any refactoring could silently break layout, navigation, or data rendering
- Priority: High

**Specific High-Risk Untested Areas:**

1. **Sidebar Active Link Navigation:**
   - Files: `app/ui/layout/sidebar/index.tsx`
   - What's not tested: IntersectionObserver behavior; scroll detection; active link highlighting logic
   - Risk: Sidebar can become desynchronized with actual scroll position; confusing UX

2. **Data Rendering in Cards:**
   - Files: `app/ui/components/cards/` (all card components)
   - What's not tested: Proper prop mapping; missing optional fields; null/undefined handling
   - Risk: Typos in data lead to broken renders; empty body fields show as blank without context

3. **External Links:**
   - Files: `app/ui/components/plink/`, links throughout (GitHub, Kaggle, company URLs, portfolio links)
   - What's not tested: Links point to valid URLs; no 404s or moved destinations
   - Risk: Broken links frustrate visitors and look unprofessional

4. **Responsive Layout:**
   - Files: `app/page.tsx`, `app/ui/layout/sidebar/index.tsx`, various components
   - What's not tested: Layout breaks at different viewport sizes; sidebar stickiness on mobile
   - Risk: Mobile experience could be broken without notice

---

*Concerns audit: 2026-06-04*
