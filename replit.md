# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Hosts the **Elite Forex Institution** website — a premium forex education and trading mentorship brand.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion

## Elite Forex Institution Website

### Brand Information
- **Brand**: Elite Forex Institution
- **Owner**: Muhammad Asad (Trading Mentor & Market Analyst)
- **Domain**: eliteforexinstitute.online
- **Tagline**: Master the markets with precision
- **Location**: 1st Floor, Royal Business Tower, Link Road, Mughalpura, Lahore
- **WhatsApp**: +92-334-4446154
- **Email**: eliteforexinstitution@gmail.com

### Pages
1. Home — Hero, highlights, why choose us, services preview, courses preview, testimonials preview, FAQ preview, CTA
2. About — Story, profile image, mission/vision/values, stats, CTA
3. Services — All 12 services in a grid, who it's for, CTA
4. Courses — 3 pricing packages (Basic Group, Elite Group, Elite 1-on-1), money back guarantee
5. Testimonials — 6 student reviews, mentor quote, CTA
6. FAQ — 17 expandable accordion FAQs
7. Contact — Contact info, social links, contact form, WhatsApp CTA
8. Disclaimer, Terms & Conditions, Privacy Policy

### Design
- Dark theme: black (#050b18), deep navy (#080d1a), gold (#d4af37), white
- Loading animation on first visit
- Floating WhatsApp button (all pages)
- Back-to-top button
- Sticky glass navbar with mobile hamburger
- Framer Motion animations on scroll
- Gold gradient text, glowing buttons, card hover effects
- Grid pattern background

### Assets
- Profile photo: `artifacts/elite-forex/public/profile.png`
- Logo: `artifacts/elite-forex/public/logo.png`

### Content data
All editable text lives in: `artifacts/elite-forex/src/data/content.ts`

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── elite-forex/        # Elite Forex Institution website (React + Vite)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```
