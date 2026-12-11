# Agency Next.js Headless WordPress Starter

A clean, reusable Next.js 16 (App Router) starter template for agency projects powered by headless WordPress, the WordPress REST API, ACF Pro Flexible Content, and Yoast SEO metadata.

## Requirements

- Node.js 20.9 or newer
- npm
- A WordPress installation with REST API enabled
- ACF Pro (with REST API enabled for your field groups)

## Getting Started

```bash
npm install
```

Copy `.env.example` to `.env.local` and configure:

```env
WORDPRESS_API_URL=https://your-wordpress-domain.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
WORDPRESS_SECTIONS_FIELD=page_components
WORDPRESS_HOME_PAGE_ID=
WORDPRESS_HOME_PAGE_SLUG=home
WORDPRESS_REVALIDATE_SECRET=replace-with-a-long-random-secret
```

- `WORDPRESS_API_URL` must be your WordPress base URL without `/wp-json`.
- `WORDPRESS_SECTIONS_FIELD` must match the ACF Flexible Content field **name** returned by the WordPress REST API (fallback checks `page_components`, `page_sections`, and `sections`).
- For a WordPress static front page, set `WORDPRESS_HOME_PAGE_ID` to its numeric ID; otherwise lookup falls back to `WORDPRESS_HOME_PAGE_SLUG`.

## Run Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Project Structure

- `src/app/[[...slug]]/page.tsx` — catch-all WordPress route supporting `/` and nested page paths (`/parent/child`) via `getPageByPath`, wrapped in `<Suspense>` for Next.js 16 `cacheComponents: true`.
- `src/app/api/revalidate/route.ts` — on-demand `POST /api/revalidate` webhook (`x-revalidate-secret`) invalidating `"wordpress"` tags or paths.
- `src/components/SectionRenderer.tsx` — renders registered ACF layouts in WordPress order, handling visibility flags (`acf_fc_layout_disabled`, `layout_hidden`) and optional `spacing_group` CSS variables.
- `src/lib/section-registry.ts` — central map of `acf_fc_layout` names to React components.
- `src/components/sections/` — put each project-specific section component here (`section-helpers.tsx` provides `SmartLink`, `DynamicHeading`, `resolveSectionImage`, `resolveSectionLink`, and sanitizers).
- `src/styles/flexible/` — optional per-section CSS/SCSS stylesheets matching each layout.
- `src/lib/wordpress.ts` & `src/lib/prepare-sections.ts` — WordPress REST client with retry/timeout, batch attachment ID media enrichment (`enrichSectionsMedia`), HTML entity decoding, and Yoast SEO mapping.
- `src/lib/site-config.ts` — WordPress asset URL and internal link normalizer (`resolveWpAssetUrl`, `normalizeHref`).

## Adding a Project-Specific ACF Section

1. Create the ACF Flexible Content layout in WordPress and enable REST API exposure on its field group.
2. Create a component in `src/components/sections/` (for example `HeroSection.tsx`) and optional CSS in `src/styles/flexible/`.
3. Register it in `src/lib/section-registry.ts` using the exact `acf_fc_layout` key returned by WordPress:

```ts
import HeroSection from "@/components/sections/HeroSection";
import type { BaseSectionData } from "@/types/sections";

export const sectionRegistry: Record<string, SectionComponent> = {
  hero_section: HeroSection,
};
```

Each component receives the ACF layout fields flat via `(data: BaseSectionData)` (same signature as `SectionRenderer`).

## Scripts

- `npm run dev` — start development server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — ESLint checks
- `npm run typecheck` — TypeScript validation
