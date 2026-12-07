# Headless Wordpress Next.js Boilerplate

An empty, reusable Next.js frontend foundation for agency projects using headless WordPress, the WordPress REST API, and ACF Pro Flexible Content.

## Requirements

- Node.js 20.9 or newer
- npm
- A WordPress installation
- ACF Pro

## Getting started

```bash
npm install
```

Copy `.env.example` to `.env.local` and configure:

```env
WORDPRESS_API_URL=https://your-wordpress-domain.com
WORDPRESS_SECTIONS_FIELD=sections
WORDPRESS_HOME_PAGE_ID=
WORDPRESS_HOME_PAGE_SLUG=home
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

`WORDPRESS_API_URL` must be the WordPress site URL without `/wp-json`.

`WORDPRESS_SECTIONS_FIELD` must match the ACF Flexible Content field **name** returned by the REST API. The default is `sections`; change it to match your backend.

For a WordPress page configured as the static front page, set `WORDPRESS_HOME_PAGE_ID` to that page's numeric ID. Otherwise, the homepage lookup uses `WORDPRESS_HOME_PAGE_SLUG`.

## Run locally

```bash
npm run dev
```

Open http://localhost:3000.

## Add a project-specific ACF section

1. Create the ACF Flexible Content layout in WordPress.
2. Make sure ACF data is exposed in the WordPress REST API.
3. Create a React component under `src/components/sections/`.
4. Register the component in `src/lib/section-registry.tsx` using the exact `acf_fc_layout` value returned by WordPress.

Example registry entry:

```tsx
import HeroSection from "@/components/sections/HeroSection/HeroSection";

export const sectionRegistry = {
  hero_section: HeroSection,
};
```

Each component receives its section object through the `data` prop.

## WordPress REST API / ACF notes

The standard WordPress Pages REST endpoint is used:

`/wp-json/wp/v2/pages`

ACF fields must be available in the REST response. Depending on the ACF and WordPress configuration, you may need to enable REST API exposure for the relevant field group or add backend configuration.

The frontend expects the Flexible Content array under the configured ACF field name. Confirm the exact JSON response before building project-specific components.

## GitHub template workflow

After pushing this boilerplate to GitHub and enabling **Template repository**, create a new repository from the template using GitHub's **Use this template** button.

For a local copy, clone the generated repository, then run `npm install`.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript validation

## Design principles

- No demo website sections are included.
- Each project owns its own ACF layouts and React components.
- ACF controls section content and order.
- Next.js controls rendering and presentation.
- CSS Modules, SCSS Modules, global CSS, or Tailwind can be chosen per project.
