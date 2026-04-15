# French Barber & Beauty Salon

## Overview

Elegant single-page website for French Barber & Beauty Salon, an Austin TX barber with French and Middle Eastern roots. The website code lives at the **project root** (not in a subdirectory).

## Business Info

- **Name**: French Barber & Beauty Salon
- **Phone**: (512) 905-7235
- **Address**: 12609 Dessau Rd Ste 102, Austin, TX 78754
- **Instagram**: https://www.instagram.com/frenchbarber512/
- **Hours**: Open 24/7 (Monday–Sunday)

## Stack

- **Frontend**: React + Vite (at project root)
- **Styling**: Tailwind CSS v4, Framer Motion animations
- **Fonts**: Playfair Display (headings), Cormorant Garamond (quotes), Inter (body)
- **UI Theme**: Dark charcoal + champagne gold, frosted liquid-glass effects
- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **TypeScript version**: 5.9

## Project Structure

```
/                         ← Website source lives here (not in artifacts/)
├── src/                  ← React components and pages
│   ├── components/
│   │   ├── Hero.tsx      ← Full-screen slideshow hero
│   │   ├── Navbar.tsx    ← Frosted glass navbar
│   │   ├── AboutServices.tsx
│   │   ├── Reviews.tsx   ← 3 liquid-glass review cards
│   │   └── FooterContact.tsx
│   ├── App.tsx
│   ├── index.css         ← Theme + Google Fonts
│   └── main.tsx
├── public/               ← Static assets (hero-1/2/3.png)
├── index.html
├── vite.config.ts        ← Root-level Vite config
├── tsconfig.app.json     ← TypeScript config for the React app
├── package.json          ← Root package (includes all frontend deps)
├── artifacts/api-server/ ← Backend API (Express)
└── lib/                  ← Shared libraries
```

## Key Commands

- `pnpm run dev` — run the website locally
- `pnpm run build` — build for production
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks from OpenAPI spec

## Website Sections

1. **Hero** — Full-screen auto-playing slideshow (fade haircut, beard trim, male face mask), French tagline, Book Now button (tel: link)
2. **About & Services** — Bio with flags, service list in liquid-glass card
3. **Reviews** — 3 five-star client reviews in frosted glass cards
4. **Footer/Contact** — Address, phone, hours, Instagram link, final CTA
