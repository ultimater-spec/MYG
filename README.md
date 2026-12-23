# MYG E-Commerce Platform — Foundation

Premium retail e-commerce foundation built for **MYG** across six business divisions:

1. Brand-New Smartphones (`/category/new-smartphones`)
2. Used & Refurbished Smartphones (`/category/refurbished-smartphones`)
3. Perfumes (`/category/perfumes`)
4. Watches (`/category/watches`)
5. Mobile Accessories (`/category/accessories`)
6. Mobile Repair & Servicing (`/services/repair`)

## Brand Tokens

- Primary Orange: `#FF6A00`
- Primary Black: `#111111`
- White: `#FFFFFF`
- Secondary Background: `#F5F5F5`
- Typography: `Space Grotesk` (display), `Inter` (body/UI), `JetBrains Mono` (specs & indices)

## Architecture

- `client/` — React 18 + TypeScript + Vite + Tailwind CSS + GSAP/ScrollTrigger + Framer Motion + React Three Fiber (`three`, `@react-three/fiber`, `@react-three/drei`)
- `server/` — Node.js + Express + TypeScript + Mongoose (MongoDB) + Zod validation

## Quick Start

```bash
# Install dependencies
npm --prefix client install
npm --prefix server install

# Run frontend (local seed fallback enabled by default)
npm run dev:client

# Run backend API (requires MongoDB URI in server/.env)
npm run dev:server

# Seed MongoDB catalog
npm run seed

# Type-check & build both apps
npm run typecheck
npm run build
```

## Switching Frontend to Live Backend API

Copy `client/.env.example` to `client/.env` and set:

```env
VITE_API_BASE_URL=/api/v1
VITE_USE_LIVE_API=true
```

