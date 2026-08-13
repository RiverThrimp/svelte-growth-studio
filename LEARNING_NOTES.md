# SvelteKit rapid-adoption notes

This repository is intentionally a learning artifact as well as a portfolio project. Each concept below is used in a business-facing feature, rather than in an isolated tutorial.

| Concept                 | Where it is applied                                   | Why it matters                                                                                     |
| ----------------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Svelte 5 runes          | `$state` and `$derived` in the lead workspace         | Keeps search, filters, modal selection, and local UI updates explicit.                             |
| SvelteKit routing       | Public home, `/login`, and protected `/admin` routes  | Separates conversion work from internal operations.                                                |
| Server actions          | Inquiry submission, sign-in, and lead-status mutation | Puts validation and database writes on the server without a separate REST layer.                   |
| SSR load functions      | `/admin/+page.server.ts`                              | Renders persisted lead data before the console reaches the browser.                                |
| Hooks and locals        | `hooks.server.ts` plus `App.Locals`                   | Verifies the signed session once per request and makes the identity available to protected routes. |
| Progressive enhancement | Public inquiry form                                   | Works as a normal HTML form, then enhances to a no-navigation success state.                       |
| E2E testing             | Playwright flows                                      | Proves the visitor inquiry and authenticated lead-management journeys.                             |

## What I would change next

- Replace environment-based single-admin authentication with an identity provider for a multi-user product.
- Move SQLite to a managed database when deploying to serverless infrastructure.
- Add CSRF protection, login throttling, password hashing, audit events, and role-based authorization before a production launch.
