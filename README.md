# House Movers Melbourne — Home Page Redesign

A mobile-first, animated React + Vite single-page home page redesign for **House Movers Melbourne** (`https://housemoversmelbourne.com.au/`), keeping the exact business name, phone number, email, office address, services, reviews, suburbs, and FAQs from the live site.

## Tech Stack

- **Framework**: React 19 + Vite + TypeScript (SPA, no Next.js, no SSR, no backend)
- **UI Library**: Material UI (`@mui/material`, `@emotion/react`, `@emotion/styled`) + custom CSS tokens (`src/styles/tokens.css`, `src/styles/global.css`)
- **Animations**: GSAP + ScrollTrigger, Framer Motion, custom animated SVG icons, lightweight adaptive canvas snow effect
- **Carousel**: Swiper (`Autoplay`, `Navigation`, `Pagination`)
- **Fonts**: Self-hosted `@fontsource/plus-jakarta-sans` (headings) + `@fontsource/inter` (body), `font-display: swap`
- **Icons**: Lucide React + custom animated SVGs
- **SEO**: `react-helmet-async` meta tags, canonical URL, Open Graph/Twitter cards, JSON-LD (`MovingCompany`, `Service` ItemList, `FAQPage`, `AggregateRating`)

## Setup & Scripts

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # Type-check with tsc -b and build production bundle into dist/
npm run preview  # Preview the production build locally
npm run lint     # Run oxlint checks
```

## Folder Structure

```text
public/
  favicon.svg        # Custom SVG brand favicon
  logo.webp          # Public logo reference for structured data
  og-image.webp      # Open Graph preview photo
  robots.txt         # Crawler directives
  sitemap.xml        # Sitemap XML
src/
  assets/images/     # Optimized WebP images downloaded from housemoversmelbourne.com.au
  components/        # All 15 page sections + Loader, SnowEffect, BackToTop, StickyCTA, SeoHead
  data/              # Single source of truth for business details, services, reviews, FAQs, suburbs
  styles/            # Design tokens, MUI theme, and global responsive styles
```

## How to Edit Business Content

All business details and copy live in `src/data/`:

- **`src/data/business.ts`**: Business name, phone (`0452 111 011`), email (`info@housemoversmelbourne.com.au`), address (`Healesville Rd, Truganina VIC 3029`), operating hours, Christmas & New Year promo banner, hero copy & trust badges, About Us, Why Choose Us, Pricing tiers, Process steps, and `formActionEndpoint` for connecting the quote form.
- **`src/data/services.ts`**: Exact 6 service offerings and descriptions.
- **`src/data/reviews.ts`**: Customer testimonials and aggregate rating metadata.
- **`src/data/areas.ts`**: Featured suburbs and full Greater Melbourne / Victoria coverage lists.
- **`src/data/faqs.ts`**: FAQ questions and answers (automatically synced to the `FAQPage` JSON-LD schema).

## Image Optimization & Credits

All photography and the brand logo were sourced directly from the live `https://housemoversmelbourne.com.au/` website and converted to optimized `.webp` files in `src/assets/images/` with explicit `width` and `height` attributes to eliminate layout shift (CLS). The hero image uses `fetchPriority="high"` while below-the-fold images use `loading="lazy"`.

## SEO & Accessibility Notes

- Single `<h1>` in the hero with clean `<h2>` / `<h3>` hierarchy across semantic `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>` landmarks.
- Interactive controls respect `min-height: 44px` tap targets on mobile and `prefers-reduced-motion`.
- `SeoHead.tsx` renders `MovingCompany`, `ItemList` (`Service`), `AggregateRating`, and `FAQPage` JSON-LD schemas alongside canonical, Open Graph, and Twitter tags.
