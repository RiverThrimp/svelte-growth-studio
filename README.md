# Morrow Studio

A production-minded SvelteKit portfolio, marketing site, and administration-console learning project for an AI content and growth studio. It demonstrates rapid framework adoption through a complete visitor-to-lead workflow, not isolated UI exercises.

## What this demonstrates

- Conversion-focused, responsive marketing design and personal positioning.
- Svelte 5 runes, SvelteKit routing, server actions, SSR data loading, and progressive enhancement.
- SQLite-backed inquiry capture and lead-status persistence.
- Signed cookie session, login route, and server-side admin-route protection.
- Playwright E2E coverage of the public inquiry and authenticated admin workflows.

See [LEARNING_NOTES.md](./LEARNING_NOTES.md) for the concept-to-feature map.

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
