# Agency Next.js Headless WordPress Starter

Reusable Next.js 16 (App Router) starter for headless WordPress projects powered by ACF Pro Flexible Content and the WordPress REST API.

## Requirements

- Node.js 20.9+
- npm
- WordPress with REST API & ACF Pro (`show_in_rest` enabled on field groups)

## Setup

```bash
npm install
```

Copy `.env.example` to `.env.local` and update:

```env
WORDPRESS_API_URL=https://your-wordpress-domain.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
WORDPRESS_SECTIONS_FIELD=page_components
WORDPRESS_HOME_PAGE_ID=
WORDPRESS_HOME_PAGE_SLUG=home
WORDPRESS_REVALIDATE_SECRET=replace-with-a-long-random-secret
```

- `WORDPRESS_API_URL` — WordPress base URL without `/wp-json`.
- `WORDPRESS_SECTIONS_FIELD` — ACF Flexible Content field **name** returned in REST (`page_components`, `page_sections`, or `sections` are also checked as fallbacks).
- `WORDPRESS_HOME_PAGE_ID` — numeric ID if WordPress uses a static front page; otherwise `WORDPRESS_HOME_PAGE_SLUG` (`home`) is used.
- `WORDPRESS_ENABLE_CACHE` — optional `"true"` / `"false"` override (`"use cache"` is enabled automatically in production builds unless `"false"`).

Run locally:

```bash
npm run dev
```

## Add a Project Section

1. Create an ACF Flexible Content layout in WordPress (`show_in_rest` enabled).
2. Create a React component under `src/components/sections/` accepting `data: BaseSectionData` (with optional CSS in `src/styles/flexible/`).
3. Register it in `src/lib/section-registry.ts` using the exact `acf_fc_layout` key:

```ts
import HeroSection from "@/components/sections/HeroSection";
import type { SectionComponent } from "@/lib/section-registry";

export const sectionRegistry: Record<string, SectionComponent> = {
  hero_section: HeroSection,
};
```

## Key Files

- `src/app/[[...slug]]/page.tsx` — catch-all WordPress page route (`/` and nested slugs) with `<Suspense>` and Yoast metadata.
- `src/app/api/revalidate/route.ts` — `POST /api/revalidate` webhook (`x-revalidate-secret`).
- `src/components/SectionRenderer.tsx` & `src/lib/section-registry.ts` — maps ACF layouts to React components.
- `src/components/sections/section-helpers.tsx` — `SmartLink`, `DynamicHeading`, `resolveSectionImage`, `resolveSectionLink`, sanitizers.
- `src/lib/wordpress.ts` & `src/lib/prepare-sections.ts` — WordPress REST client, batch media ID enrichment, and SEO helpers.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript check
