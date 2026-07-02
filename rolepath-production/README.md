# Rolepath Production

Production-ready starter architecture for Rolepath, derived from the prototype in `../job_search_hub_prototype`.

## What this includes

- `Next.js` + `TypeScript` production app skeleton
- `Prisma` schema for core Rolepath domains
- OAuth-first auth configuration via `Auth.js`
- REST API starter routes and OpenAPI contract
- Public profile and authenticated app route structure
- Supporting architecture docs for auth, APIs, and MVP delivery phases

## Stack

- Frontend: `Next.js`, `React`, `TypeScript`, `Tailwind CSS`
- Backend: Next route handlers + service-layer pattern
- Database: `PostgreSQL` with `Prisma`
- Auth: `Auth.js`
- Storage: `S3` / `R2`
- Queue / cache: `Redis` + `BullMQ`
- Analytics: `PostHog`
- Monitoring: `Sentry`

## Project structure

```text
rolepath-production/
  prisma/
  docs/
  src/
    app/
    lib/
```

## Key routes

- App: `/profile`, `/home`, `/matches`, `/pipeline`, `/saved`, `/analytics`, `/resumes`
- Public profile: `/in/:slug`
- APIs: `/api/me`, `/api/profile/me`, `/api/public/profiles/:slug`, `/api/recommendations`

## Run locally

This workspace does not currently have `npm` available, so dependencies were not installed automatically. Once `npm`, `pnpm`, or `yarn` is available:

```bash
cp .env.example .env.local
npm install
npx prisma generate
npm run dev
```

## Source references

- Product strategy and metrics: `../job_search_hub_prototype/PRD.md`
- Prototype feature inventory: `../job_search_hub_prototype/README.md`
- Prototype client state domains: `../job_search_hub_prototype/app.js`
