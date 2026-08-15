import { defineConfig } from '@playwright/test';

export default defineConfig({
	webServer: {
		command: 'node scripts/reset-e2e-db.mjs && pnpm build && pnpm preview',
		port: 4173,
		env: {
			ADMIN_EMAIL: 'admin@morrow.studio',
			ADMIN_PASSWORD: 'change-this-before-sharing',
			SESSION_SECRET: 'playwright-only-session-secret',
			DATABASE_PATH: 'data/morrow.e2e.db'
		}
	},
	testMatch: '**/*.e2e.{ts,js}'
});
