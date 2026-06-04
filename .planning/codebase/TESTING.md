# Testing Patterns

**Analysis Date:** 2026-06-04

## Test Framework

**Status:** No testing framework configured

- Runner: Not installed
- Test files: None present (searched for `*.test.ts`, `*.test.tsx`, `*.spec.ts`, `*.spec.tsx`)
- Assertion library: Not configured
- Configuration files: No `jest.config.js`, `vitest.config.ts`, or similar
- Test coverage tools: Not configured

**Note:** This is a client-side portfolio site with static content and minimal business logic, which may justify the absence of formal testing infrastructure.

## Linting and Code Quality

While formal testing is absent, code quality is enforced via linting:

**Linting Framework:**
- Tool: ESLint 9.x with FlatConfig
- Config: `eslint.config.mjs`
- Command: `npm run lint`
- Rules extend:
  - `next/core-web-vitals` — Next.js best practices
  - `next/typescript` — TypeScript type safety

**TypeScript:**
- Strict mode enabled (`tsconfig.json`)
- Type checking enforced at compile time
- All props typed via interfaces in `*.types.ts` files

## Component Patterns (Testable Design)

**Functional Components:**
- All components use functional component pattern with TypeScript `FC<Props>`
- Props fully typed via separate `*.types.ts` interfaces
- Makes components easy to unit test via props injection

**Example Testable Component (from `app/ui/components/skill/index.tsx`):**
```typescript
const Skill: FC<skillProps> = ({ title }) => {
  return (
    <p className='text-(--accent) border-b border-(--accent)'>{title}</p>
  )
}
```

**State Management Pattern:**
- React hooks (`useState`, `useEffect`) used for local state
- No global state management to mock
- Stateless presentational components can be tested as pure functions

**Example Stateful Component (from `app/ui/layout/sidebar/index.tsx` lines 15-41):**
```typescript
const Sidebar = () => {
  const [active, setActive] = useState("");
  
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(...);
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  
  // ... render
}
```

**Potential Test Areas (if testing were to be added):**
- IntersectionObserver behavior in Sidebar component
- Prop passing through component hierarchy
- Tailwind className rendering

## Data Patterns (Easily Testable)

**Static Data Structure (from `app/data/projects.ts`):**
```typescript
const Projects: projectProps[] = [
  {
    title: "Centro infantil Progredir",
    body: "",
    builtWith: ["Next.js", "TypeScript"],
    path: "https://centroprogredir.com",
    year: '2025',
    madeAt: 'Centro Infantil Progredir'
  },
  // ... more items
]
```

**Advantages for Testing:**
- Pure data arrays—can be imported and validated
- Typed via interfaces—compile-time verification
- No database or external dependencies
- Data mutations easily traceable through re-export barrel

## Build and Compile Checks

**Development Server:**
```bash
npm run dev        # Runs with Turbopack, includes type checking
```

**Production Build:**
```bash
npm run build      # Full TypeScript compilation and optimization
```

**Type Checking:**
- TypeScript strict mode enforces type safety at compile time
- `noEmit: true` in `tsconfig.json` ensures type errors prevent builds
- All component props validated at build time

## Environment and Configuration

**Configuration Files Present:**
- `tsconfig.json` — TypeScript configuration with strict mode
- `eslint.config.mjs` — ESLint FlatConfig with Next.js rules
- `next.config.ts` — Next.js framework configuration
- `package.json` — Dependencies and scripts

**No Env-Based Testing:**
- `.env` files not used for test configuration
- Static content site—no test environment needs

## Manual Testing Approach

**Current Practice (inferred from codebase structure):**

**UI Testing:**
- Run `npm run dev` and manually verify:
  - Component rendering via browser
  - Sidebar navigation scroll tracking
  - Responsive layout via breakpoints (lg:, md: utilities)
  - External links open in new tabs

**Content Updates:**
- Edit data files in `app/data/` and verify in dev server
- No data validation framework

**Build Validation:**
- Run `npm run build` to verify no TypeScript errors
- Vercel deployment serves as final integration test

## Known Gaps and Recommendations

**Current Gaps:**

| Area | Gap | Impact |
|------|-----|--------|
| Unit testing | No unit test framework | Component logic uncovered by automated tests |
| Integration testing | No E2E framework | Page interactions not verified automatically |
| Snapshot testing | Not configured | UI regressions not detected |
| Accessibility testing | No a11y framework | ARIA attributes not validated |
| Build coverage | No code coverage metrics | Untested code paths unknown |

**Recommendations for Adding Tests (if needed):**

**Unit Testing:**
- Consider Vitest (faster, Vite-native) or Jest for component testing
- Target: `app/ui/components/**/*.tsx`
- Mock pattern: Pass props directly for stateless components

**E2E Testing:**
- Consider Playwright or Cypress for user flow validation
- Target: Navigation, external link behavior, responsive breakpoints

**Test File Placement:**
- Co-locate with components: `ComponentName/__tests__/index.test.tsx`
- Or separate directory: `__tests__/components/ComponentName.test.tsx`

## Summary

This codebase relies on:
1. **TypeScript strict mode** for type safety at compile time
2. **ESLint** for code quality enforcement
3. **Next.js build validation** for runtime checks
4. **Manual testing via dev server** for UI/UX verification

For a static portfolio site with minimal business logic, this lightweight approach is reasonable. If more complex features (form handling, API integration, user interactions) are added, formal testing would become beneficial.

---

*Testing analysis: 2026-06-04*
