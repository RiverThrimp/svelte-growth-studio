# Morrow Studio

An independent SvelteKit demo of a responsive studio site with a server-rendered inquiry workflow and a protected local admin console.

![Morrow Studio home page](./docs/screenshots/home.png)

**What I built:** the SvelteKit application, server actions, SQLite-backed demo workflow, signed-session protection, responsive UI, and Playwright coverage.

[Screenshots](./docs/screenshots) · [Architecture](#architecture) · [Security](#security) · [Upwork case study](./upwork/case-study.md)

> This is an **Independent Demo**. Companies, contacts, pipeline figures, and case-study metrics are illustrative local demo data, not customer results.

## Business Problem

Small studios need a focused public site and a lightweight way to capture and triage inquiries without exposing their internal workflow. This project demonstrates that visitor-to-lead path with server rendering, progressive enhancement, and an authenticated console.

## Key Features

- Responsive Svelte 5 marketing site with accessible navigation and inquiry form.
- SvelteKit server action with validation and progressively enhanced success state.
- SQLite-backed local lead capture and status updates.
- Signed, HTTP-only session cookies and server-side `/admin` protection.
- Explicit loading, empty, validation-error, and unauthorized states.
- Playwright coverage for inquiry submission, authentication failure, lead filtering, and status updates.

## Architecture

```text
Visitor → SvelteKit page + enhanced form → server action → SQLite demo database
Admin → signed cookie → hooks.server session verification → protected /admin route
```

The app deliberately keeps its data boundary local: `src/lib/server/database.ts` owns SQLite access and `src/lib/server/auth.ts` owns authentication configuration and signed-session logic.

## Tech Stack

- Svelte 5, SvelteKit 2, TypeScript, Vite
- Tailwind CSS 4
- SQLite with better-sqlite3 and Drizzle ORM
- Playwright, ESLint, Prettier

## Engineering Highlights

- Uses server actions instead of client-side credentials or a public write API.
- Uses HMAC-signed, HTTP-only session cookies; production cookies are marked `Secure`.
- Production refuses administrator login unless every required environment variable is configured.
- Uses a reproducible Playwright web-server configuration with test-only credentials.

## AI-Assisted Development

ChatGPT, Claude, Codex, and AI coding agents may be used for requirement decomposition, architecture exploration, implementation, testing, refactoring, debugging, and documentation. Changes are human-reviewed and validated with type checking, linting, E2E tests, and a production build; unverified AI output is not treated as production-ready.

## Getting Started

```sh
pnpm install
cp .env.example .env
pnpm dev
```

Open `http://localhost:5173`. The local demo credentials are the values in your uncommitted `.env` file.

## Environment Variables

| Variable         | Required locally | Required in production | Purpose                |
| ---------------- | ---------------- | ---------------------- | ---------------------- |
| `ADMIN_EMAIL`    | No               | Yes                    | Administrator email    |
| `ADMIN_PASSWORD` | No               | Yes                    | Administrator password |
| `SESSION_SECRET` | No               | Yes                    | Session signing secret |

Local defaults exist solely for offline demonstration. In production, missing values disable admin login rather than falling back to predictable credentials.

## Testing

```sh
pnpm check
pnpm lint
pnpm exec playwright install chromium
pnpm test:e2e
pnpm build
```

## Deployment

No public deployment is configured yet. Before deployment, use a host supported by the selected SvelteKit adapter, set all production environment variables, use a persistent database volume or managed database, and verify the deployed cookie/session behavior over HTTPS.

## Security

- Never commit `.env`, production credentials, or database files.
- The application does not accept or store payment information, wallet secrets, or private keys.
- The bundled database is illustrative local data only.
- The admin console is a demo workflow, not a production authorization system.

## Roadmap

- [ ] Add an adapter and production deployment configuration after a hosting choice is approved.
- [ ] Add CSRF protection and rate limiting before accepting real inquiries.
- [ ] Replace local SQLite storage with an approved managed data store for production use.

## License

[MIT](./LICENSE)
