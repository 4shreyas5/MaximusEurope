# Maximus

The Maximus website. Next.js (App Router) + TypeScript + Tailwind CSS v4.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Design system

The visual design system — colors, typography, spacing, and component rules —
is defined in [`DESIGN.md`](./DESIGN.md) and implemented as design tokens in
[`src/app/globals.css`](./src/app/globals.css) via Tailwind's `@theme`. Shared
content (nav items, service copy, etc.) lives in
[`src/lib/site-config.ts`](./src/lib/site-config.ts).

## Environment

Set `NEXT_PUBLIC_SITE_URL` to the production domain before deploying — it
drives `metadataBase`, canonical URLs, and the sitemap/robots output.

## Structure

- `src/app` — routes (App Router)
- `src/components/ui` — design-system primitives (Button, Container, etc.)
- `src/components/layout` — Header, Footer, MobileNav
- `src/components/sections` — homepage section components
- `src/lib` — shared content and config

Only the homepage is built so far. Internal pages (`/about`, `/services/*`,
`/industries`, `/why-maximus`, `/careers`, `/insights`, `/contact`) follow the
same component patterns once the homepage foundation is confirmed stable.
