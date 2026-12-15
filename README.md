# WhatBytes E-Commerce Storefront

A full-stack e-commerce storefront built for the WhatBytes frontend engineering assignment, featuring a Next.js App Router frontend with Tailwind CSS, Framer Motion micro-interactions, Zustand persistent cart state, and a TypeScript Express REST API.

## Live Deployment

- **Frontend (Vercel):** `https://whatbytes-storefront.vercel.app` *(placeholder — replace with your deployed URL)*
- **Backend API (Vercel):** `https://whatbytes-api.vercel.app` *(placeholder — replace with your deployed API URL)*

## Tech Stack

### Frontend (`frontend/`)
- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS with extracted design tokens (`brand-*`, `surface-*`, `ink-*`, layered shadows) & `Inter` via `next/font/google`
- **Motion:** Framer Motion (`<Magnetic>` cursor-following wrapper, staggered product cards, layout reflow, route transitions, spring cart badge, `prefers-reduced-motion` support)
- **State:** Zustand with `persist` middleware (`localStorage`) + hydration-safe `useHydrated` hook
- **Icons:** `lucide-react`

### Backend (`backend/`)
- **Runtime:** Node.js, Express, TypeScript
- **Data:** Curated 22-product catalog in `src/data/products.json`
- **Deployment:** Vercel Serverless via `api/index.ts` and `vercel.json` (also compatible with Render/Railway)

## Folder Structure

```text
WhatBytes/
├── backend/
│   ├── api/index.ts              # Vercel serverless entrypoint
│   ├── src/
│   │   ├── app.ts                # Express app & CORS config
│   │   ├── server.ts             # Local dev HTTP server
│   │   ├── data/products.json    # 22-product seed catalog
│   │   ├── routes/               # /api/products & /api/categories
│   │   ├── services/             # Multi-filter & lookup logic
│   │   └── types/product.ts
│   ├── .env.example
│   └── vercel.json
└── frontend/
    ├── public/images/products/   # Studio SVG product assets (3 views per product)
    ├── src/
    │   ├── app/
    │   │   ├── page.tsx          # Home product listing (/)
    │   │   ├── cart/page.tsx     # Shopping cart (/cart)
    │   │   └── product/[id]/     # Product detail (/product/[id]) + not-found
    │   ├── components/
    │   │   ├── cart/             # CartItemRow, OrderSummary
    │   │   ├── layout/           # Header, Footer, MobileFilterDrawer
    │   │   ├── product/          # ProductCard, ProductGrid, FilterSidebar, PriceRangeSlider, Carousel, Skeletons, EmptyState
    │   │   └── ui/               # Magnetic, MotionProvider, RatingStars, ToastProvider
    │   ├── hooks/                # useDebounce, useHydrated, useProductFilters
    │   ├── lib/                  # api.ts, utils.ts
    │   ├── store/                # useCartStore.ts
    │   └── types/                # product.ts
    ├── .env.example
    └── vercel.json
```

## Environment Variables

### `backend/.env`
Copy `backend/.env.example` to `backend/.env`:
```env
PORT=4000
CORS_ORIGIN=http://localhost:3000
```

### `frontend/.env.local`
Copy `frontend/.env.example` to `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Local Setup

1. **Install and start the backend API**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   The API will start on `http://localhost:4000`.

2. **Install and start the frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

## API Endpoints

- `GET /api/health` — API health check
- `GET /api/products` — Supports combined `?search=&category=&brand=&minPrice=&maxPrice=`
- `GET /api/products/:id` — Single product details (`404` when not found)
- `GET /api/categories` — Categories with product counts

## Deployment (Vercel)

Deploy `backend/` and `frontend/` as two separate Vercel projects from this monorepo:

1. **Backend Project:** Set **Root Directory** to `backend`, add `CORS_ORIGIN=https://<your-frontend-domain>`, and deploy (`vercel.json` routes all requests to `api/index.ts`).
2. **Frontend Project:** Set **Root Directory** to `frontend`, add `NEXT_PUBLIC_API_URL=https://<your-backend-domain>`, and deploy.

*(Note: For heavier production workloads or persistent databases, deploying `backend/` as a long-lived Node service on Railway or Render is an easy alternative to serverless.)*

## Screenshots

- **Product Listing (`/`):** ![Product Listing](./docs/screenshots/home.png) *(add captured screenshot)*
- **Product Detail (`/product/[id]`):** ![Product Detail](./docs/screenshots/detail.png) *(add captured screenshot)*
- **Shopping Cart (`/cart`):** ![Shopping Cart](./docs/screenshots/cart.png) *(add captured screenshot)*
