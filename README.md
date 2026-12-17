# House Movers Melbourne — Homepage Redesign

A modern, mobile-first homepage redesign concept for **House Movers Melbourne**, an Australian moving and removal services business. Built as a responsive, animated single-page React application, the project focuses on clear service information, an accessible browsing experience, and polished visual interactions.

> **Project scope:** This repository contains a frontend homepage redesign concept—not the business's official live website, a multi-page platform, or a complete booking system.

## Overview

The design brings together an engaging hero section, service listings, local coverage information, customer reviews, and a quote enquiry interface. Smooth motion, responsive layouts, and structured content help present the business consistently across screen sizes.

**Original business website:** [housemoversmelbourne.com.au](https://housemoversmelbourne.com.au/)

## Key Features

- **Responsive, mobile-first layout** — Designed for phones, tablets, and desktop screens.
- **Animated interface** — GSAP, ScrollTrigger, and Framer Motion for motion and scroll effects.
- **Services and service areas** — Dedicated sections for removal services and Melbourne coverage.
- **Quote enquiry interface** — Frontend form section for requesting a moving quote.
- **Customer-focused content** — Reviews, FAQs, pricing information, and process overview.
- **Polished visual details** — Interactive components, carousel functionality, and seasonal visual effects.
- **SEO foundations** — Metadata, social sharing tags, and structured-data components.
- **Accessibility considerations** — Semantic page structure, responsive controls, and reduced-motion styling.

## Technology Stack

| Category | Technologies |
| --- | --- |
| Core | React 19, TypeScript, Vite |
| Interface | Material UI, Emotion, CSS |
| Animation | GSAP, ScrollTrigger, Framer Motion |
| Carousel | Swiper |
| Icons | Lucide React, SVG |
| Typography | Plus Jakarta Sans, Inter |
| SEO | React Helmet Async, JSON-LD |

## Getting Started

### Prerequisites

- Node.js and npm

### Run locally

```bash
git clone https://github.com/Heera-deep/house-movers.git
cd house-movers
npm install
npm run dev
```

Open the local URL shown by Vite in your terminal.

### Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and generate the production build |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run TypeScript checks |

## Project Structure

```text
├── public/              # Favicon, social preview, robots.txt, sitemap
├── src/
│   ├── assets/          # Project images and other assets
│   ├── components/      # Homepage sections and UI components
│   ├── data/            # Business information, services, areas, reviews, FAQs
│   ├── styles/          # Design tokens, theme, and global styles
│   ├── App.tsx          # Main application component
│   └── main.tsx         # Application entry point
├── index.html
├── package.json
└── vite.config.ts
```

## Content & Customization

Website content is organized under `src/data/` to keep business information separate from presentation components:

- `business.ts` — Contact information, business copy, and promotional content.
- `services.ts` — Service descriptions.
- `areas.ts` — Service locations and coverage.
- `reviews.ts` — Customer review content.
- `faqs.ts` — Frequently asked questions.
- `media.ts` — Media-related data.

Design tokens and shared styling are defined in `src/styles/`. Homepage sections can be maintained in `src/components/`.

## SEO & Performance

The project includes a dedicated SEO component, structured metadata, local-business schema markup, social sharing assets, and a responsive image-led layout. It also includes reduced-motion considerations for visitors who prefer fewer animations.

## Important Notes

This project demonstrates a **single-page frontend design**. The quote form is a UI feature and should not be assumed to submit real enquiries without a configured working endpoint. No backend, payment processing, or booking management system is included.

Business branding and imagery are associated with House Movers Melbourne and used here as part of the redesign concept. This repository is not presented as the official business website.
