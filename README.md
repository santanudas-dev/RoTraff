# Smart Traffic & Urban Mobility Platform

A community-driven traffic and mobility platform built for Indian roads and cities — live traffic, AI-assisted routing, incident reporting, and admin moderation, on a fully open-source stack.

## Stack

- **Frontend**: React 19, Vite, TailwindCSS v4, MapLibre GL (OpenStreetMap), TanStack Query, Zustand, React Hook Form + Zod
- **Backend**: NestJS, Socket.IO, BullMQ + Redis, Prisma + PostgreSQL/PostGIS
- **Providers** (all behind adapter interfaces — see `apps/api/src/providers/`): Nominatim (geocoding), OSRM (routing, mock fallback included), Gemini (AI), Supabase (auth + storage)

## Prerequisites

- Node.js 20+
- [pnpm](https://pnpm.io/installation) 9+
- Docker (for Postgres/PostGIS and Redis)

## Quick start

```bash
./scripts/setup.sh
pnpm dev
```

This starts Postgres+PostGIS and Redis in Docker, installs all workspace dependencies, runs Prisma migrations, and starts both the API (`:4000`) and web app (`:5173`).

## Manual setup

```bash
cp .env.example .env      # fill in Supabase, Google OAuth, Gemini keys
pnpm install
docker compose -f docker/docker-compose.yml up -d postgres redis
cd apps/api && pnpm prisma:generate && pnpm prisma:migrate && cd ../..
pnpm dev
```

## Required external accounts

The app runs with **mock adapters** for routing and traffic by default (`TRAFFIC_DATA_SOURCE=MOCK`, no `OSRM_BASE_URL`), so you can explore the map and UI without any external keys. To exercise real functionality:

| Feature | Requires |
|---|---|
| Login/signup | Supabase project (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`) |
| Google sign-in | Google OAuth client (`GOOGLE_CLIENT_ID`/`SECRET`) |
| AI route recommendation, eco score, departure suggestion | Gemini API key (free tier) |
| Real routing (not straight-line mock) | A running OSRM instance — see `docker/docker-compose.yml`'s `osrm` profile, or use the public demo server for testing only |

## Monorepo structure

```
apps/
  web/       React frontend, feature-first (see apps/web/src/features/)
  api/       NestJS backend, feature modules + provider adapters
packages/
  shared/    Zod schemas shared by both — the single source of truth for API contracts
docker/      docker-compose.yml (Postgres+PostGIS, Redis, OSRM)
scripts/     setup.sh
```

Every external dependency (maps, routing, traffic data, AI, auth, storage) sits behind an adapter interface in `apps/api/src/providers/`. Swapping a provider means writing one new adapter file — no business logic changes.

## Testing

```bash
pnpm test        # Vitest unit tests across all packages
pnpm test:e2e     # Playwright end-to-end tests (web app)
```

## Architecture documentation

See `docs/` for the database ER diagram, API contracts, and sequence diagrams referenced during development.
