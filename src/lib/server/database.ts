import Database from 'better-sqlite3';
import { env } from '$env/dynamic/private';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

import { initialLeads, type Lead, type LeadStatus } from '$lib/data/studio';

const databasePath = env.DATABASE_PATH ?? resolve('data/morrow.db');
mkdirSync(dirname(databasePath), { recursive: true });
const sqlite = new Database(databasePath);
sqlite.pragma('journal_mode = WAL');
sqlite.exec(
	`CREATE TABLE IF NOT EXISTS leads (id TEXT PRIMARY KEY, company TEXT NOT NULL, contact TEXT NOT NULL, email TEXT, source TEXT NOT NULL, budget TEXT NOT NULL, status TEXT NOT NULL, message TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);`
);

const existing = sqlite.prepare('SELECT COUNT(*) AS count FROM leads').get() as { count: number };
if (existing.count === 0) {
	const insert = sqlite.prepare(
		'INSERT INTO leads (id, company, contact, source, budget, status, created_at, updated_at) VALUES (@id, @company, @contact, @source, @budget, @status, @createdAt, @updatedAt)'
	);
	sqlite.transaction(() =>
		initialLeads.forEach((lead) =>
			insert.run({ ...lead, createdAt: lead.updatedAt, updatedAt: lead.updatedAt })
		)
	)();
}

function toLead(row: Record<string, string>): Lead {
	return {
		id: row.id,
		company: row.company,
		contact: row.contact,
		source: row.source,
		budget: row.budget,
		status: row.status as LeadStatus,
		updatedAt: row.updated_at
	};
}

export function getLeads(): Lead[] {
	return (
		sqlite.prepare('SELECT * FROM leads ORDER BY created_at DESC').all() as Record<string, string>[]
	).map(toLead);
}

export function createInquiry(input: { name: string; email: string; message: string }) {
	const now = new Date().toISOString();
	sqlite
		.prepare(
			"INSERT INTO leads (id, company, contact, email, source, budget, status, message, created_at, updated_at) VALUES (@id, '待确认', @contact, @email, '官网询盘', '待确认', '新线索', @message, @createdAt, @updatedAt)"
		)
		.run({
			id: `L-${Date.now().toString().slice(-6)}`,
			contact: input.name,
			email: input.email,
			message: input.message,
			createdAt: now,
			updatedAt: now
		});
}

export function updateLeadStatus(id: string, status: LeadStatus) {
	sqlite
		.prepare('UPDATE leads SET status = ?, updated_at = ? WHERE id = ?')
		.run(status, new Date().toISOString(), id);
}
