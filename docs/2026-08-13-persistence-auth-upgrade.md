# Persistence and authentication upgrade

## Requirement source

Upgrade the Svelte portfolio project so it demonstrates rapid framework learning and credible frontend delivery for Upwork and open-source review.

## Changes

- Replaced browser-only inquiry and lead data with a local SQLite database.
- Added SvelteKit server actions for inquiry capture, sign-in, and lead status updates.
- Added a signed, HTTP-only cookie session and a server-side `/admin` route guard.
- Added an English login page, `.env.example`, English project positioning, and `LEARNING_NOTES.md`.
- Updated Playwright to authenticate before exercising the protected lead workflow.

## Validation

- `pnpm check`: passed with 0 errors and 0 warnings.
- `pnpm lint`: passed.
- `pnpm test:e2e`: 2/2 passed.
- `pnpm build`: passed.

## Limitations and rollback

This is a single-admin local demo. It uses environment-based credentials and SQLite, not a multi-user production identity provider. A production release still needs password hashing, rate limiting, CSRF protection, auditing, role authorization, and a managed database. Roll back by reverting this change; the local database is ignored by Git and no remote migration occurs.
