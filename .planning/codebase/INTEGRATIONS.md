# External Integrations

**Analysis Date:** 2026-06-04

## APIs & External Services

**Analytics:**
- Vercel Analytics - Web analytics and performance monitoring
  - SDK/Client: `@vercel/analytics` (v2.0.1)
  - Integration: `<Analytics />` component imported in `app/layout.tsx` (line 4, 51)
  - Purpose: Tracks page views, user interactions, and Core Web Vitals

**External Links (No API Integration):**
- GitHub (`https://github.com/mbstxs`) - Profile link in `app/ui/layout/sidebar/index.tsx`
- Kaggle (`https://www.kaggle.com/mbstxs`) - Profile link in `app/ui/layout/sidebar/index.tsx`
- Coursera (`https://www.coursera.org/professional-certificates/ibm-data-science`) - Certification link in `app/data/certifications.ts`

## Data Storage

**Databases:**
- None - This is a static portfolio site with no database

**File Storage:**
- Local filesystem only - Static assets served from `/public/` directory
  - Favicon: `favicon.ico`, `apple-icon.png`
  - OG image: `og-image.png`
  - Manifest: `manifest.json`
  - Icons: `icon0.svg`, `icon1.png`

**Caching:**
- Next.js built-in caching:
  - Static generation for all pages (default App Router behavior)
  - Incremental Static Regeneration (ISR) not explicitly configured

## Authentication & Identity

**Auth Provider:**
- None - No authentication required for this portfolio site
- No login/user sessions

## Monitoring & Observability

**Error Tracking:**
- Vercel Analytics (basic error monitoring included)
- No dedicated error tracking service (e.g., Sentry, Datadog)

**Logs:**
- Server logs via Vercel deployment platform
- Browser console logging via standard `console` methods (not observed in codebase)

## CI/CD & Deployment

**Hosting:**
- Vercel (implied via `@vercel/analytics` dependency and Next.js conventions)
- Domain: `m-bastos.com` (referenced in `app/robots.ts`, `app/sitemap.ts`, `app/layout.tsx`)

**CI Pipeline:**
- Not detected - No GitHub Actions or other CI configuration files found
- Likely Vercel's automatic deployment on git push to main/production branches

## Environment Configuration

**Required env vars:**
- `NAME` (optional, used in `app/archive/page.tsx` line 14, defaults to empty string)
  - Purpose: Display user's name in archive page breadcrumb

**Secrets location:**
- `.env` file present but empty
- Environment variables likely managed via Vercel deployment dashboard

## Webhooks & Callbacks

**Incoming:**
- None detected

**Outgoing:**
- Analytics events sent to Vercel Analytics endpoint (via `@vercel/analytics` SDK)

## Third-Party Fonts

**Google Fonts:**
- Geist Sans - Primary sans-serif font (loaded in `app/layout.tsx` line 6)
- Geist Mono - Monospace font for code (loaded in `app/layout.tsx` line 11)
- Imported via Next.js `next/font/google` (server-side optimization)

## SEO & Social Meta Integrations

**Open Graph:**
- OG image: `/og-image.png` (1200x630px)
- Configured in `app/layout.tsx` (lines 22-30)
- Site URL: `https://m-bastos.com`

**Twitter/X:**
- Twitter Card enabled in `app/layout.tsx` (lines 31-35)
- Shares OG image for social previews

**Sitemap & Robots:**
- Sitemap: `app/sitemap.ts` - Generates XML sitemap at `/sitemap.xml`
- Robots: `app/robots.ts` - Configures crawling rules (disallows `/resume.pdf`, `/admin`, `/contact`)

---

*Integration audit: 2026-06-04*
