# MonkeySpend Website (React + Node.js + PostgreSQL)

High-performance marketing website and SEO calculator hub for **monkeyspend.com**, designed to convert organic web traffic into **Google Play** and **Apple App Store** installs.

## Architecture & Performance (Developer Notes)

- **Frontend (`frontend/`)**: React 18, Vite, TypeScript, Tailwind CSS, Framer Motion, React Router.
  - Fully mobile responsive (right-side slide-in drawer navbar, mobile comparison cards, touch-friendly controls).
  - Smooth GPU-friendly infinite ambient animations (zero custom cursor effects).
  - All **7 financial calculators** run 100% client-side — **zero server / DB load**.
  - All **5 CSV templates** are generated in the browser — **zero server / DB load**.
  - Dynamic SEO titles & meta descriptions per route.
  - Code-split Vite production bundle (`vendor`, `motion`, `icons`).
- **Backend (`backend/`)**: Node.js + Express + PostgreSQL (`pg`).
  - **Tuned `pg` Pool** with statement/query timeouts (`5s`) and graceful shutdown.
  - **In-memory TTL Cache** middleware on all public read endpoints (`/api/plans`, `/api/faqs`, `/api/screenshots`, `/api/guides`) with `Cache-Control` and `X-Cache` headers.
  - **Non-blocking Async Analytics Queue**: Play Store / App Store click events return `202 Accepted` immediately and flush to PostgreSQL in batched multi-row `INSERT`s every 5 seconds.
  - **Rate limiting** (`express-rate-limit`), **Helmet** headers, and **Gzip compression**.
  - **Graceful Fallback**: If PostgreSQL is unavailable locally, the API serves the exact same seed data from memory.
- **Load Balancing (`docker-compose.yml` + `nginx/nginx.conf`)**:
  - Runs **2x Node.js API replicas** behind **Nginx (`least_conn` + keepalive + gzip + rate limiting)** with PostgreSQL 16.

## Local Development

```bash
# 1. Install dependencies
npm run install:all

# 2. (Optional) Configure PostgreSQL
cp backend/.env.example backend/.env
# Edit DATABASE_URL in backend/.env and run:
npm run db:init --prefix backend

# 3. Run backend (default http://localhost:8788)
npm run dev:backend

# 4. Run frontend (http://localhost:5173)
npm run dev:frontend
```

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: MonkeySpend website, SEO tools, Node API, PostgreSQL & load balancer"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
git push -u origin main
```

## Deployment Options

1. **Render (One-Click Full Stack via `render.yaml`)**:
   - Connect your GitHub repo on [render.com](https://render.com) → **New Blueprint** → deploys PostgreSQL + Node API + React static site automatically.
2. **Vercel / Netlify (Frontend)**:
   - Root directory: `frontend` | Build command: `npm run build` | Output directory: `dist`.
   - SPA routing is preconfigured via `frontend/vercel.json` and `frontend/public/_redirects`.
3. **VPS / Docker with Nginx Load Balancer**:
   ```bash
   npm run build
   docker compose up -d --build
   ```

## Customizing Store Links & Screenshots

- Update store links in `frontend/src/data/siteData.ts` (`STORE_URLS`).
- Add real app screenshot URLs into `app_screenshots.image_url` in PostgreSQL (or `FALLBACK_SCREENSHOTS` in `frontend/src/data/siteData.ts`) — the homepage slider automatically renders them inside the phone frames.
