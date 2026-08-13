# Morrow Studio

A SvelteKit portfolio, marketing site, and administration-console learning project for an AI content and growth studio.

## Run locally

```sh
pnpm install
pnpm dev
```

Open the public site at `http://localhost:5173` and the Studio Console at `/admin`.

## Quality commands

```sh
pnpm check
pnpm lint
pnpm exec playwright install chromium
pnpm test:e2e
pnpm build
```

## Current scope

- Public marketing site: profile, services, work, and inquiry success flow.
- Admin console: metrics, lead filtering/searching, detail dialog, and status updates.
- All business data is local demo data; no credentials, database, or production authentication are included yet.
