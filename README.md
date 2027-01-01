# InfluenceOrbit

Marketing site for InfluenceOrbit, an influencer marketing agency that connects Indian brands with vetted creators. One page, static React build, no backend.

## What's on the site

The landing page in `src/pages/Index.tsx` stacks these sections in order:

- **Hero** — oversized editorial type, campaign image, full-screen menu
- **Stats** — brand collabs, vetted creators, average ROI, client satisfaction
- **Problem** — what creators and brands each struggle with
- **Services** — the eight things the agency does, from creator discovery to reporting
- **For creators / For brands** — a tabbed panel: what we do for you, who should join, how it works
- **How it works** — five steps from strategy call to reporting
- **Commission** — 10% on deals closed through InfluenceOrbit, no upfront fees
- **Brand lead form** — brand name, email, campaign goal, budget range, message
- **Vision** — what the agency is building towards
- **Testimonials** — creator and brand tabs
- **FAQ** — accordion, eight questions
- **Final CTA and footer** — start a campaign, join the creator network

A thin scroll-progress bar sits above everything.

## How inquiries work

There is no server, database or form service behind the site.

- The brand form composes a `mailto:` link with the submitted fields and opens the visitor's mail client addressed to `Influenceorbit15@gmail.com`.
- Creator applications open a Google Form, linked from the services section, the creator panel and the final CTA.
- Contact links are email and Instagram (`@influence0rbit`).

All copy, stats and testimonials are hardcoded in the components; nothing is loaded from a CMS or an API.

## Stack

- Vite 5, React 18, TypeScript
- Tailwind CSS 3 with shadcn/ui components on Radix primitives (`src/components/ui/`)
- framer-motion for the hero and scroll animations
- lucide-react icons
- react-router-dom with two routes: `/` (Index) and `*` (NotFound)
- Fonts: Archivo and Instrument Serif, loaded from Google Fonts in `src/index.css`
- Vitest and Testing Library, set up but only an example test so far

## Project structure

```
index.html            meta tags, Open Graph, JSON-LD for the business and the FAQ
public/               favicon, robots.txt, sitemap.xml
src/
  main.tsx            mounts App into #root
  App.tsx             router and providers (react-query, tooltips, toasts)
  index.css           Tailwind layers, colour tokens, glass-card and glow helpers
  pages/              Index.tsx (the landing page) and NotFound.tsx
  components/         one file per section, plus Navbar and ScrollProgress
  components/ui/      shadcn/ui primitives used by the accordion, dialog and toasts
  hooks/              use-mobile, use-toast
  lib/utils.ts        cn() class merge helper
  test/               vitest setup and an example test
  assets/             banner and brand imagery
tailwind.config.ts    fonts, colour tokens, keyframes
vite.config.ts        port 8080, "@" alias for src
components.json       shadcn/ui config
```

## Running it

```sh
npm install
npm run dev      # http://localhost:8080
npm run build    # static build into dist/
npm run preview
npm run lint
npm run test
```

No environment variables and no API keys. Everything the site needs is in the code.

## Editing copy

Each section's text lives in the component that renders it, so most edits are in `src/components/*.tsx`. Colours, fonts and spacing tokens are in `src/index.css` and `tailwind.config.ts`. The page's title, meta description and structured data are in `index.html`.

## Deploying

The site publishes through Lovable to https://influenceorbit-org.lovable.app, which is also the canonical URL and the target in `public/robots.txt` and `public/sitemap.xml`. The build output is plain static files, so any static host works.
