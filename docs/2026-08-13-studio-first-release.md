# Morrow Studio first release

## Requirement source

User request: rapidly learn Svelte while producing a high-quality personal profile website, a marketing website, and a complete administration interface. The agreed business direction is an AI content and growth studio.

## Architecture

- SvelteKit + TypeScript provides public routes (`/`) and the internal Studio Console (`/admin`).
- `src/lib/data/studio.ts` is the typed, local demo data boundary. It can be replaced by a database repository without rewriting UI components.
- The public contact form and admin updates are client-side demo interactions in this release; they do not persist after a full refresh.

## Changed behavior

Before: stock SvelteKit welcome page and Playwright demo route.

After:

- The home page introduces Morrow, its growth services, selected cases, profile, and an accessible inquiry form with a success state.
- The administration console has summary metrics, lead status filtering, text search, lead detail dialog, and status updates.
- Both public and internal views use a shared `BrandMark` component and responsive layouts.

## Affected files

- `src/routes/+page.svelte`
- `src/routes/admin/+page.svelte`
- `src/routes/layout.css`
- `src/lib/data/studio.ts`
- `src/lib/components/BrandMark.svelte`
- `src/routes/demo/playwright/page.svelte.e2e.ts`

## E2E scenarios

1. A visitor completes the home-page contact form and sees the successful-submission state.
2. An admin filters the lead list to new leads, opens a lead, changes its status, and sees the updated status.

## Verification

All quality gates passed on 2026-08-13:

- `pnpm check`: 0 errors, 0 warnings.
- `pnpm lint`: Prettier and ESLint passed.
- `pnpm exec playwright test`: 2/2 passed (home inquiry submission; admin filter and lead-status update).
- `pnpm build`: production build passed.

## Risks and rollback

The form, metrics, and lead data are deliberately local demo data. Before production, add authentication, server validation, database persistence, audit history, and rate limiting. Roll back by reverting this release's files; no external data migration is involved.
